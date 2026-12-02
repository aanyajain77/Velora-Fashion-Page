import PageLink from '../PageLink.jsx';
import useStore from '../../hooks/useStore.js';
import { Products } from '../../lib/products.js';
import { Cart, Wishlist, formatPrice } from '../../lib/store.js';

/*
 * "Saved Items" grid of the profile page (markup of profile.js loadWishlist()).
 *
 * `items` is the list as it was when the tab was last loaded. `synced` is true
 * once a cart or wishlist change has happened since then: from that moment the
 * original page's shared script marked the cards with their saved / in-bag
 * state, exactly as it did for product cards on every page.
 */
export default function ProfileWishlist({ items, synced, onRemove, onAddToBag }) {
  useStore();

  if (!items.length) {
    return (
      <div className="panel-empty-state" style={{ gridColumn: '1 / -1' }}>
        <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
        <h3 className="empty-state-title">Your Wishlist is Empty</h3>
        <p className="empty-state-text">Save the luxury styles you love to purchase whenever you are ready.</p>
        <PageLink href="/home" className="btn btn-primary">Discover the Atelier</PageLink>
      </div>
    );
  }

  return items.map((p) => {
    const wished = Wishlist.has(p.id);
    const inCart = Cart.has(p.id);
    const url = Products.url(p);
    return (
      <div
        className={`product-card${synced && wished ? ' in-wishlist' : ''}${synced && inCart ? ' in-cart' : ''}`}
        data-product-id={p.id}
        key={p.id}
      >
        <div className="product-image-box">
          {p.badge && <span className="product-badge">{p.badge}</span>}
          <PageLink href={url}>
            <img src={p.image} alt={p.alt || p.name} loading="lazy" />
          </PageLink>
          <button
            type="button"
            className={`wishlist-btn${!synced || wished ? ' active' : ''}`}
            data-remove-wishlist={p.id}
            title="Remove from wishlist"
            aria-label={synced ? (wished ? 'Remove from Wishlist' : 'Add to Wishlist') : 'Remove'}
            aria-pressed={synced ? (wished ? 'true' : 'false') : undefined}
            onClick={(event) => {
              event.preventDefault();
              onRemove(p.id);
            }}
          >
            ×
          </button>
        </div>
        <div className="product-content">
          {p.subcategory && <span className="product-category">{p.subcategory}</span>}
          <h3 className="product-name">
            <PageLink href={url}>{p.name}</PageLink>
          </h3>
          <div className="product-price">{formatPrice(p.price)}</div>
          <button
            type="button"
            className="add-cart-btn btn-wishlist-add-bag"
            data-product-id={p.id}
            onClick={(event) => {
              event.preventDefault();
              onAddToBag(p.id);
            }}
          >
            Add to Bag
          </button>
        </div>
      </div>
    );
  });
}
