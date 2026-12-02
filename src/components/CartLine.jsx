import { useEffect, useLayoutEffect, useRef } from 'react';
import PageLink from './PageLink.jsx';
import { useShopUI, variantLabel } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';
import { Cart, formatPrice } from '../lib/store.js';

/*
 * One line of the bag (markup of js/cart-page.js buildLine()) with its
 * quantity stepper, quantity box and Remove button. `item` is a cart line
 * joined with its product and totals (Cart.items()).
 */
export default function CartLine({ item }) {
  const { toast } = useShopUI();
  const inputRef = useRef(null);
  const { product } = item;
  const url = Products.url(product);
  const variant = variantLabel(product, item.size, item.color);

  // The current line is looked up at click time, as the original handlers did.
  const currentLine = () => Cart.getLine(item.key);

  function handleRemove() {
    const line = currentLine();
    if (!line) return;
    const snapshot = { size: line.size, color: line.color, qty: line.qty };
    if (!Cart.remove(line.key)) return;
    toast(`Removed ${product ? product.name : 'item'} from your bag.`, {
      actionLabel: 'Undo',
      onAction: () => { Cart.add(line.productId, snapshot); },
    });
  }

  function step(delta) {
    const line = currentLine();
    if (line) Cart.setQty(line.key, line.qty + delta);
  }

  // The box shows the line's quantity (set on the element, as the original did).
  useLayoutEffect(() => {
    inputRef.current.value = String(item.qty);
  }, [item.qty]);

  // Typed quantities are applied when the box is committed (the DOM "change"
  // event: Enter or leaving the field), not on every keystroke.
  useEffect(() => {
    const input = inputRef.current;
    const onChange = () => {
      const line = currentLine();
      if (!line) return;
      const q = Math.floor(Number(input.value));
      if (!Number.isFinite(q) || q < 1) {
        input.value = String(line.qty); // reject invalid input, keep the line
        return;
      }
      Cart.setQty(line.key, Math.min(q, 10));
    };
    input.addEventListener('change', onChange);
    return () => input.removeEventListener('change', onChange);
  });

  return (
    <li className="cart-line" data-key={item.key}>
      <PageLink className="cart-line__media" href={url}>
        <img src={product.image} alt={product.alt || product.name} loading="lazy" />
      </PageLink>
      <div className="cart-line__info">
        <span className="cart-line__category">{product.subcategory || ''}</span>
        <PageLink className="cart-line__name" href={url}>{product.name}</PageLink>
        {variant && <span className="cart-line__variant">{variant}</span>}
        <div className="cart-line__price">
          <span className="cart-line__unit">{formatPrice(item.unitPrice)}</span>
          {product.compareAtPrice && product.compareAtPrice > item.unitPrice && (
            <span className="cart-line__compare">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
        <button
          className="cart-line__remove"
          type="button"
          data-action="remove"
          aria-label={`Remove ${product.name} from bag`}
          onClick={handleRemove}
        >
          Remove
        </button>
      </div>
      <div className="velora-qty cart-line__qty">
        <button
          className="velora-qty__btn"
          type="button"
          data-action="dec"
          disabled={item.qty <= 1}
          aria-label={`Decrease quantity of ${product.name}`}
          onClick={() => step(-1)}
        >
          −
        </button>
        <input
          ref={inputRef}
          className="velora-qty__input"
          type="number"
          min="1"
          max="10"
          data-action="input"
          aria-label={`Quantity of ${product.name}`}
        />
        <button
          className="velora-qty__btn"
          type="button"
          data-action="inc"
          disabled={item.qty >= 10}
          aria-label={`Increase quantity of ${product.name}`}
          onClick={() => step(1)}
        >
          +
        </button>
      </div>
      <div className="cart-line__total">{formatPrice(item.lineTotal)}</div>
    </li>
  );
}
