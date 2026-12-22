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

// Keep the proxy aligned with the picker's PH, non-explicit search. Fixed
// params may be repeated with these values but are always sent upstream.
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

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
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
      sendJson(res, 502, { error: "upstream_unreachable" });
      return;
    }

    // Never forward an Apple redirect (e.g. Location: musics://...) to the browser.
    if (upstreamResponse.status >= 300 && upstreamResponse.status < 400) {
      sendJson(res, 502, { error: "upstream_redirect" });
      return;
    }

    const data = await upstreamResponse.json().catch(() => null);
    if (data === null) {
      sendJson(res, upstreamResponse.ok ? 502 : upstreamResponse.status, {
        error: "upstream_invalid_response",
      });
      return;
    }

    sendJson(res, upstreamResponse.status, data);
  };
}
