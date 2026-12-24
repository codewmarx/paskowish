// Same-origin proxy for Apple's iTunes Search API metadata endpoints.
// Apple intermittently redirects browser/mobile User-Agent requests to its
// musics:// scheme, which cross-origin fetch cannot follow. Preview audio
// still streams directly from Apple's CDN; this only forwards search/lookup.
const ITUNES_ORIGIN = "https://itunes.apple.com";
const REQUEST_TIMEOUT_MS = 8000;
const PROXY_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const SEARCH_TERM_MAX = 200;
const SEARCH_LIMIT_MAX = 25;
const SEARCH_LIMIT_DEFAULT = 15;
const TRACK_ID_PATTERN = /^\d{1,12}$/;

// Keep the proxy aligned with the picker's PH search. Fixed params may be
// repeated with these values but are always sent upstream.
const SEARCH_FIXED_PARAMS = {
  media: "music",
  entity: "song",
  country: "ph",
  explicit: "No",
};

const LOOKUP_FIXED_PARAMS = {
  entity: "song",
  country: "ph",
};

// Apple allows roughly 20 calls/minute per IP. Each deployed function only
// serves one resource (search or lookup), so keep separate conservative
// budgets under that combined ceiling, plus short-lived public metadata caches
// that also let Vercel's CDN absorb repeated queries.
const CACHE_TTL_MS = 5 * 60 * 1000;
const STALE_CACHE_TTL_MS = 30 * 60 * 1000;
const CACHE_MAX_ENTRIES = 200;
const BUDGET_WINDOW_MS = 60 * 1000;
const UPSTREAM_BUDGET = { search: 10, lookup: 8 };
const PUBLIC_CACHE_CONTROL =
  "public, max-age=0, s-maxage=300, stale-while-revalidate=600";

const responseCache = new Map();
const inFlight = new Map();
const upstreamRequests = { search: [], lookup: [] };

function sendJson(res, status, body, cacheControl = "no-store") {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", cacheControl);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(body));
}

function hasFixedParams(params, fixedParams) {
  return Object.entries(fixedParams).every(
    ([key, expected]) => params.get(key) === null || params.get(key) === expected,
  );
}

function buildUpstreamParams(resource, params) {
  if (resource === "search") {
    const term = params.get("term")?.trim() ?? "";
    if (!term || term.length > SEARCH_TERM_MAX) return null;
    if (!hasFixedParams(params, SEARCH_FIXED_PARAMS)) return null;

    const rawLimit = params.get("limit");
    const limit = rawLimit === null ? SEARCH_LIMIT_DEFAULT : Number(rawLimit);
    if (!Number.isInteger(limit) || limit < 1 || limit > SEARCH_LIMIT_MAX) {
      return null;
    }

    return new URLSearchParams({
      ...SEARCH_FIXED_PARAMS,
      limit: String(limit),
      term,
    });
  }

  const id = params.get("id") ?? "";
  if (!TRACK_ID_PATTERN.test(id)) return null;
  if (!hasFixedParams(params, LOOKUP_FIXED_PARAMS)) return null;

  return new URLSearchParams({ ...LOOKUP_FIXED_PARAMS, id });
}

function readCache(key, now) {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (now - entry.storedAt > STALE_CACHE_TTL_MS) {
    responseCache.delete(key);
    return null;
  }
  return entry;
}

function writeCache(key, status, data, now) {
  if (responseCache.has(key)) responseCache.delete(key);
  responseCache.set(key, { status, data, storedAt: now });
  while (responseCache.size > CACHE_MAX_ENTRIES) {
    responseCache.delete(responseCache.keys().next().value);
  }
}

function reserveUpstreamCall(resource, now) {
  const times = upstreamRequests[resource];
  while (times.length > 0 && now - times[0] >= BUDGET_WINDOW_MS) {
    times.shift();
  }
  if (times.length >= UPSTREAM_BUDGET[resource]) return false;
  times.push(now);
  return true;
}

async function fetchItunes(resource, params) {
  const upstream = new URL(`${ITUNES_ORIGIN}/${resource}`);
  upstream.search = params.toString();

  let upstreamResponse;
  try {
    upstreamResponse = await fetch(upstream, {
      method: "GET",
      headers: {
        accept: "application/json",
        "user-agent": PROXY_USER_AGENT,
      },
      redirect: "manual",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    return { error: "upstream_unreachable", status: 502 };
  }

  // Never forward an Apple redirect (e.g. Location: musics://...) to the browser.
  if (upstreamResponse.status >= 300 && upstreamResponse.status < 400) {
    return { error: "upstream_redirect", status: 502 };
  }

  const data = await upstreamResponse.json().catch(() => null);
  if (data === null) {
    return {
      error: "upstream_invalid_response",
      status: upstreamResponse.ok ? 502 : upstreamResponse.status,
    };
  }

  return {
    status: upstreamResponse.status,
    ok: upstreamResponse.ok,
    data,
  };
}

function sendOutcome(res, outcome, cacheKey, cached) {
  if (outcome.ok) {
    writeCache(cacheKey, outcome.status, outcome.data, Date.now());
    sendJson(res, outcome.status, outcome.data, PUBLIC_CACHE_CONTROL);
    return;
  }

  // On upstream errors, keep serving recent public metadata when possible.
  if (cached) {
    sendJson(res, cached.status, cached.data, PUBLIC_CACHE_CONTROL);
    return;
  }

  if (outcome.error) {
    sendJson(res, outcome.status, { error: outcome.error });
    return;
  }

  sendJson(res, outcome.status, outcome.data);
}

export function createItunesHandler(resource) {
  if (resource !== "search" && resource !== "lookup") {
    throw new Error(`Unsupported iTunes resource: ${resource}`);
  }

  return async function handler(req, res) {
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      sendJson(res, 405, { error: "method_not_allowed" });
      return;
    }

    let requestUrl;
    try {
      requestUrl = new URL(req.url, "http://localhost");
    } catch {
      sendJson(res, 400, { error: "bad_request" });
      return;
    }

    const params = buildUpstreamParams(resource, requestUrl.searchParams);
    if (!params) {
      sendJson(res, 400, { error: "invalid_params" });
      return;
    }

    const cacheKey = `${resource}:${params.toString().toLowerCase()}`;
    const now = Date.now();
    const cached = readCache(cacheKey, now);

    if (cached && now - cached.storedAt < CACHE_TTL_MS) {
      sendJson(res, cached.status, cached.data, PUBLIC_CACHE_CONTROL);
      return;
    }

    const pending = inFlight.get(cacheKey);
    if (pending) {
      const outcome = await pending;
      sendOutcome(res, outcome, cacheKey, cached);
      return;
    }

    if (!reserveUpstreamCall(resource, now)) {
      if (cached) {
        sendJson(res, cached.status, cached.data, PUBLIC_CACHE_CONTROL);
        return;
      }
      res.setHeader("Retry-After", "60");
      sendJson(res, 429, { error: "rate_limited" });
      return;
    }

    const request = fetchItunes(resource, params);
    inFlight.set(cacheKey, request);

    let outcome;
    try {
      outcome = await request;
    } finally {
      inFlight.delete(cacheKey);
    }

    sendOutcome(res, outcome, cacheKey, cached);
  };
}
