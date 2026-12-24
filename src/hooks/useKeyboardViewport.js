import { useSyncExternalStore } from "react";

const KEYBOARD_OPEN_THRESHOLD = 120;
const VIEWPORT_MARGIN = 16;

let cachedKey = null;
let cachedViewport = null;

function getViewport() {
  const visualViewport = window.visualViewport;
  if (!visualViewport) return null;

  const key = `${window.innerHeight}|${visualViewport.height}|${visualViewport.offsetTop}`;
  if (key !== cachedKey) {
    cachedKey = key;
    const keyboardOpen =
      window.innerHeight - visualViewport.height >= KEYBOARD_OPEN_THRESHOLD;
    cachedViewport = keyboardOpen
      ? {
          top: Math.round(visualViewport.offsetTop + visualViewport.height / 2),
          maxHeight: Math.max(
            0,
            Math.round(visualViewport.height) - VIEWPORT_MARGIN,
          ),
        }
      : null;
  }

  return cachedViewport;
}

function getInactiveViewport() {
  return null;
}

function subscribe(onChange) {
  const visualViewport = window.visualViewport;
  if (!visualViewport) return () => {};

  let frame = 0;
  const scheduleUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      onChange();
    });
  };

  visualViewport.addEventListener("resize", scheduleUpdate);
  visualViewport.addEventListener("scroll", scheduleUpdate);
  window.addEventListener("resize", scheduleUpdate);

  return () => {
    if (frame) cancelAnimationFrame(frame);
    visualViewport.removeEventListener("resize", scheduleUpdate);
    visualViewport.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
  };
}

function subscribeInactive() {
  return () => {};
}

// Keep a fixed dialog centered in the visible visual viewport when the mobile
// soft keyboard overlays the layout viewport (mainly iOS Safari). Returns null
// whenever no keyboard is detected so normal centered positioning is untouched.
export default function useKeyboardViewport(active) {
  return useSyncExternalStore(
    active ? subscribe : subscribeInactive,
    active ? getViewport : getInactiveViewport,
    getInactiveViewport,
  );
}
