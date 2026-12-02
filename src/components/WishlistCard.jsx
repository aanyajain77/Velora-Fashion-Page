import PageLink from './PageLink.jsx';
import { useShopUI } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';
import { Cart, Wishlist, formatPrice } from '../lib/store.js';

/*
 * Saved-product card of the wishlist page (markup of js/wishlist-page.js
 * buildCard()): the product's options, a remove button (× on the image and a
 * "Remove" text button) and "Add to Bag", which goes through the shared cart
 * flow so size and colour are requested when needed. Adding to the bag never
 * removes the item from the wishlist.
 */
export default function WishlistCard({ product }) {
  const { toast, requestAdd } = useShopUI();
  const url = Products.url(product);
  const needsOptions = product.sizes.length > 0 || product.colors.length > 0;

  function handleRemove(event) {
    event.preventDefault();
    if (!Wishlist.remove(product.id)) return;
    toast(`Removed from wishlist: ${product.name}`, { actionLabel: 'Undo', onAction: () => Wishlist.add(product.id) });
  }

  function handleAdd(event) {
    event.preventDefault();
    requestAdd(product);
    // On this page the original had two click handlers on the button (the
    // shared card handler and the wishlist page's own). When the product needs
    // options both ran, so the picker was opened a second time.
    if (needsOptions) requestAdd(product);
  }

  return (
    <div className="product-card wishlist-card" data-product-id={product.id}>
      <div className="product-image-box">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <PageLink className="wishlist-card__link" href={url}>
          <img src={product.image} alt={product.alt || product.name} loading="lazy" />
        </PageLink>
        <button
          className="wishlist-btn active wishlist-btn--remove"
          type="button"
          data-action="remove"
          aria-label={`Remove ${product.name} from wishlist`}
          title="Remove from wishlist"
          onClick={handleRemove}
        >
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l6 6M9 3L3 9"></path>
          </svg>
        </button>
      </div>
      <div className="product-content">
        {product.subcategory && <span className="product-category">{product.subcategory}</span>}
        <h3 className="product-name">
          <PageLink href={url}>{product.name}</PageLink>
        </h3>
        <div className="product-price">
          {formatPrice(product.price)}
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="wishlist-card__compare">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
        <div className="wishlist-card__options">
          {product.sizes.length > 0 && (
            <span className="wishlist-card__option">{`${Products.sizeLabel(product)}s: ${product.sizes.join(', ')}`}</span>
          )}
          {product.colors.length > 0 && (
            <span className="wishlist-card__option wishlist-card__colors">
              <span>{'Colours: '}</span>
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  className="wishlist-card__swatch"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  aria-label={c.name}
                ></span>
              ))}
            </span>
          )}
          {!needsOptions && <span className="wishlist-card__option">One size</span>}
        </div>
        <button className="add-cart-btn" type="button" data-action="add" onClick={handleAdd}>
          {Cart.has(product.id) ? 'Add Another to Bag' : 'Add to Bag'}
        </button>
        <button className="wishlist-card__remove" type="button" data-action="remove" onClick={handleRemove}>Remove</button>
      </div>
    </div>
  );
}
