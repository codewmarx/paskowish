// Session-scoped flag for the draft-restored notice only.
// Deliberately separate from the toast store so other toasts are unaffected.
const NOTICE_KEY = "paskowish.create.draft-notice";

export function hasShownDraftNotice() {
  try {
    return window.sessionStorage.getItem(NOTICE_KEY) === "1";
  } catch {
    // Storage unavailable; fall back to showing the notice.
    return false;
  }
}

export function markDraftNoticeShown() {
  try {
    window.sessionStorage.setItem(NOTICE_KEY, "1");
  } catch {
    // Storage unavailable; the notice may repeat within this session.
  }
}
