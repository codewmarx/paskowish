// Entry guide for the create page. Shown once per browser session.
const NOTICE_KEY = "paskowish.create.notice";

export function hasSeenCreateNotice() {
  try {
    return window.sessionStorage.getItem(NOTICE_KEY) === "1";
  } catch {
    // Storage unavailable; show the notice.
    return false;
  }
}

export function markCreateNoticeSeen() {
  try {
    window.sessionStorage.setItem(NOTICE_KEY, "1");
  } catch {
    // Storage unavailable; the notice may repeat within this session.
  }
}
