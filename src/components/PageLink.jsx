import { useNavigate } from 'react-router-dom';

/*
 * Link to another Velora page.
 *
 * Renders a normal <a> with the same href the original markup used
 * (e.g. "/men"), but moves between pages with React Router instead of a
 * full page load. Modified clicks (new tab, etc.) are left to the browser.
 *
 * Same-page "#..." links are NOT PageLinks: they stay plain <a> elements so
 * the browser handles them natively (the CSS :target modals and smooth
 * anchor scrolling depend on that).
 */
export function isPlainLeftClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function toRoute(href) {
  const url = new URL(href, window.location.href);
  return url.pathname + url.search + url.hash;
}

export default function PageLink({ href, onClick, children, ...rest }) {
  const navigate = useNavigate();

  function handleClick(event) {
    if (onClick) onClick(event);
    if (event.defaultPrevented || !isPlainLeftClick(event) || rest.target === '_blank') return;
    event.preventDefault();
    navigate(toRoute(href));
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
