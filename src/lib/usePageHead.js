import { useLayoutEffect, useState } from 'react';

/*
 * Per-page <head> management.
 *
 * Each original HTML page loaded its own fonts and stylesheets, and several
 * of those stylesheets define the same selectors differently. To keep every
 * page looking exactly as before, a page declares the stylesheets it used and
 * this hook makes the document carry exactly that set, in the same order:
 *
 *   - stylesheets the new page needs are added (already-present ones are reused)
 *   - the page waits for them to load before it renders (as a blocking
 *     <link rel="stylesheet"> did in the original pages)
 *   - stylesheets left over from the previous page are then removed
 *
 * It also sets the document title, the <meta name="description"> (for the
 * pages that had one) and the <body> class of the page.
 */
const MANAGED = 'data-velora-page-style';

function managedLinks() {
  return Array.from(document.head.querySelectorAll(`link[${MANAGED}]`));
}

function whenLoaded(link) {
  if (link.sheet) return Promise.resolve();
  return new Promise((resolve) => {
    link.addEventListener('load', resolve, { once: true });
    link.addEventListener('error', resolve, { once: true });
  });
}

function setDescription(content) {
  let meta = document.head.querySelector('meta[name="description"]');
  if (!content) {
    if (meta) meta.remove();
    return;
  }
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export default function usePageHead({ title, description = '', stylesheets = [], bodyClass = '' }) {
  const [ready, setReady] = useState(false);
  const key = stylesheets.join('|');

  useLayoutEffect(() => {
    let cancelled = false;
    setReady(false);

    const existing = new Map(managedLinks().map((link) => [link.getAttribute(MANAGED), link]));
    const wanted = [];
    let cursor = null;

    stylesheets.forEach((href) => {
      let link = existing.get(href);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.setAttribute(MANAGED, href);
        if (cursor) cursor.after(link);
        else {
          const first = managedLinks()[0];
          if (first) first.before(link);
          else document.head.appendChild(link);
        }
      }
      cursor = link;
      wanted.push(link);
    });

    Promise.all(wanted.map(whenLoaded)).then(() => {
      if (cancelled) return;
      managedLinks().forEach((link) => {
        if (!wanted.includes(link)) link.remove();
      });
      if (title) document.title = title;
      setDescription(description);
      document.body.className = bodyClass;
      setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [key, title, description, bodyClass]);

  return ready;
}
