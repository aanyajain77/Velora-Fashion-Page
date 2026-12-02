import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { isPlainLeftClick, toRoute } from './PageLink.jsx';

/*
 * Confirmation toast (markup of js/cart-ui.js toast()).
 * `box` is the current toast, or null when nothing is showing; the host
 * element stays in the page once the first toast has been shown.
 */
export default function Toast({ box, onHide }) {
  const navigate = useNavigate();

  function handleAction(event) {
    const { options } = box;
    if (typeof options.onAction === 'function') {
      event.preventDefault();
      options.onAction();
      onHide();
      return;
    }
    const href = options.actionHref || '#';
    if (href.startsWith('#') || !isPlainLeftClick(event)) return;
    event.preventDefault();
    navigate(toRoute(href));
  }

  return createPortal(
    <div className="velora-toast-host" role="status" aria-live="polite">
      {box && (
        <div
          key={box.id}
          className={`velora-toast${box.options.tone ? ` is-${box.options.tone}` : ''}${box.visible ? ' is-visible' : ''}`}
        >
          <span className="velora-toast__msg">{box.message}</span>
          {box.options.actionLabel && (
            <a className="velora-toast__action" href={box.options.actionHref || '#'} onClick={handleAction}>
              {box.options.actionLabel}
            </a>
          )}
          <button type="button" className="velora-toast__close" aria-label="Dismiss" onClick={onHide}>×</button>
        </div>
      )}
    </div>,
    document.body
  );
}
