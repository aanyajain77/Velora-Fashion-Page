/*
 * Scroll position memory.
 *
 * When the original pages were reloaded, or reached again with the browser's
 * Back/Forward buttons, the browser put the page back at the scroll position
 * it was left at. It can only do that when the page content exists as the
 * document loads; React renders it a moment later, so the position is
 * remembered here (per history entry, for this tab) and re-applied once the
 * page is on screen.
 */
const PREFIX = 'velora:scroll:';

let recording = false;   // only record while a finished page is on screen
let restoreNext = false; // should the page view being opened get its old position back?

function entryKey() {
  const state = window.history.state;
  return `${PREFIX}${window.location.pathname}:${(state && state.key) || 'default'}`;
}

function read() {
  try {
    const value = window.sessionStorage.getItem(entryKey());
    return value === null ? null : Number(value);
  } catch (err) {
    return null;
  }
}

window.addEventListener('scroll', () => {
  if (!recording) return;
  try {
    window.sessionStorage.setItem(entryKey(), String(window.scrollY));
  } catch (err) {
    /* storage unavailable: nothing to remember */
  }
}, { passive: true });

/** A new page view starts. `restore` = it was reached by reload or Back/Forward. */
export function beginPageView(restore) {
  recording = false;
  restoreNext = restore;
}

/** The page's content is now rendered. Returns true when an earlier scroll position was put back. */
export function pageViewReady() {
  let restored = false;
  if (restoreNext) {
    const top = read();
    if (top !== null && Number.isFinite(top)) {
      window.scrollTo({ top, left: 0, behavior: 'instant' });
      restored = true;
    }
  }
  restoreNext = false;
  recording = true;
  return restored;
}

/** Was this document itself opened by a reload or Back/Forward? */
export function documentWasRestored() {
  const [entry] = window.performance.getEntriesByType('navigation');
  return Boolean(entry) && (entry.type === 'reload' || entry.type === 'back_forward');
}
