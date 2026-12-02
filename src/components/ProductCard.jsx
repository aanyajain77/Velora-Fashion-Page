import useStore from '../hooks/useStore.js';
import { useShopUI } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';
import { Cart, Wishlist } from '../lib/store.js';

const HEART_PATH = 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z';

/*
 * Product card used in the product grids.
 *
 * The text and image shown come from the page (props), exactly as written in
 * the original markup; `id` ties the card to the catalog entry used by the
 * cart and wishlist. The heart button is the one js/wishlist-ui.js added to
 * every card, and the in-wishlist / in-cart classes are the ones js/app.js
 * kept in sync.
 */
export default function ProductCard({ id, anchorId, badge, image, alt, category, name, price, stars, reviews, addLabel }) {
  useStore();
  const { requestAdd, toggleWishlist } = useShopUI();

  const product = Products.get(id);
  const wished = product ? Wishlist.has(id) : false;
  const inCart = product ? Cart.has(id) : false;

  return (
    <div
      className={`product-card${wished ? ' in-wishlist' : ''}${inCart ? ' in-cart' : ''}`}
      data-product-id={id}
      id={anchorId}
    >
      <div className="product-image-box">
        {badge && <span className="product-badge">{badge}</span>}
        <img src={image} alt={alt} />
        {product && (
          <button
            type="button"
            className={`wishlist-btn wishlist-btn--injected${wished ? ' active' : ''}`}
            aria-label={wished ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-pressed={wished ? 'true' : 'false'}
            onClick={(event) => {
              event.preventDefault();
              toggleWishlist(product);
            }}
          >
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d={HEART_PATH}></path>
            </svg>
          </button>
        )}
      </div>
      <div className="product-content">
        {category && <span className="product-category">{category}</span>}
        <h3 className="product-name">{name}</h3>
        <div className="product-price">{price}</div>
        <div className="rating-row">
          <span className="stars">{stars}</span>
          <span>{reviews}</span>
        </div>
        <button
          className="add-cart-btn"
          onClick={(event) => {
            event.preventDefault();
            requestAdd(product);
          }}
        >
          {addLabel}
        </button>
      </div>
    </div>
  );
}
