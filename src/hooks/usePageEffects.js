import { useEffect } from 'react';
import { pageViewReady } from '../lib/scrollMemory.js';

/*
 * Things the original pages got for free from a full page load, re-created
 * once a page's markup is on screen.
 */

/**
 * app.js markLoadedImages(): tag every image on the page with a "loaded"
 * class once it has loaded (or failed).
 */
export function watchImage(img) {
  if (!img || img.dataset.veloraWatched) return;
  img.dataset.veloraWatched = '1';
  const done = () => img.classList.add('loaded');
  if (img.complete) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
}

function markLoadedImages() {
  document.querySelectorAll('img').forEach(watchImage);
}

/**
 * A browser only applies a URL "#fragment" (scrolling to it and matching the
 * CSS :target selector that opens the modals) to elements that exist while
 * the document loads. React renders the page slightly later, so the fragment
 * is re-applied once the page is ready.
 */
function jumpToFragment(hash) {
  // Jump straight there, as a page load does (the stylesheet's smooth
  // scrolling only applies to links clicked later).
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.location.replace(hash);
  root.style.scrollBehavior = previous;
  if (!root.getAttribute('style')) root.removeAttribute('style');
}

function applyUrlFragment() {
  const { hash } = window.location;
  if (hash.length <= 1 || !document.getElementById(decodeURIComponent(hash.slice(1)))) return null;
  jumpToFragment(hash);
  return hash;
}

/**
 * While a page is still loading, the browser keeps the "#fragment" target in
 * place as images and fonts arrive and move the content. Do the same:
 * re-apply the fragment each time one of the page's images finishes and once
 * the fonts are in, then stop (also as soon as the visitor scrolls, clicks or
 * types). Returns a cleanup function.
 */
function keepFragmentInViewWhileLoading(hash) {
  const pending = Array.from(document.images).filter((img) => !img.complete);
  const USER_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  let remaining = pending.length;
  let active = true;

  const realign = () => {
    if (active && window.location.hash === hash) jumpToFragment(hash);
  };
  function stop() {
    active = false;
    pending.forEach((img) => {
      img.removeEventListener('load', onImageDone);
      img.removeEventListener('error', onImageDone);
    });
    USER_EVENTS.forEach((type) => window.removeEventListener(type, stop));
  }
  function finish() {
    document.fonts.ready.then(() => {
      realign();
      stop();
    });
  }
  function onImageDone() {
    realign();
    remaining -= 1;
    if (remaining === 0) finish();
  }

  pending.forEach((img) => {
    img.addEventListener('load', onImageDone);
    img.addEventListener('error', onImageDone);
  });
  USER_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  if (remaining === 0) finish();
  return stop;
}

export default function usePageEffects(ready) {
  useEffect(() => {
    if (!ready) return undefined;
    markLoadedImages();
    const fragment = applyUrlFragment();
    const restored = pageViewReady(); // a reload / Back-Forward visit returns to where it was instead
    if (fragment && !restored) return keepFragmentInViewWhileLoading(fragment);
    return undefined;
  }, [ready]);
}
