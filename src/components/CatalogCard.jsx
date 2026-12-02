import useStore from '../hooks/useStore.js';
import { useShopUI } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';
import { Cart, Wishlist } from '../lib/store.js';

const HEART_PATH = 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z';

/*
 * Catalog product card with badge(s), wishlist heart, optional colour
 * swatches and a link that opens the product's quick view (Accessories,
 * Footwear and Sale pages).
 *
 * Everything shown comes from the page (props), as written in the original
 * markup; `id` ties the card to the catalog entry used by the wishlist and
 * cart. `quickView` is the "#..." link that opens the product's pure-CSS
 * quick-view modal. The pages differ slightly in their badge markup:
 *   badges         Accessories: a group of tags      [{ label, sale }]
 *   flatBadge      Footwear: a single badge          { label, accent }
 *   discountBadge  Sale: the "50% OFF" badge
 */
export default function CatalogCard({
  id, anchorId, badges, flatBadge, discountBadge, image, alt, category, title, stars, reviews, price, oldPrice, saveBadge,
  savingsLabel, swatches, quickView, actionClass = 'btn-quickview', actionLabel = 'Quick View',
}) {
  useStore();
  const { toggleWishlist } = useShopUI();

  const product = Products.get(id);
  const wished = product ? Wishlist.has(id) : false;
  const inCart = product ? Cart.has(id) : false;

  return (
    <div
      className={`product-card${wished ? ' in-wishlist' : ''}${inCart ? ' in-cart' : ''}`}
      data-product-id={id}
      id={anchorId}
    >
      {badges && (
        <div className="product-badge-group">
          {badges.map((badge) => (
            <span key={badge.label} className={`badge-tag${badge.sale ? ' sale' : ''}`}>{badge.label}</span>
          ))}
        </div>
      )}
      {flatBadge && <span className={`product-badge${flatBadge.accent ? ' accent-badge' : ''}`}>{flatBadge.label}</span>}
      {discountBadge && <span className="discount-badge">{discountBadge}</span>}
      <button
        className={`wishlist-btn${wished ? ' active' : ''}`}
        aria-label={wished ? 'Remove from Wishlist' : 'Add to Wishlist'}
        aria-pressed={product ? (wished ? 'true' : 'false') : undefined}
        onClick={(event) => {
          event.preventDefault();
          toggleWishlist(product);
        }}
      >
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d={HEART_PATH}></path>
        </svg>
      </button>
      <div className="product-image-wrapper">
        <img src={image} alt={alt} className="product-img" />
      </div>
      <div className="product-info">
        <span className="product-category-label">{category}</span>
        <h3 className="product-title">{title}</h3>
        <div className="product-rating">
          {`${stars} `}
          <span className="count">{reviews}</span>
        </div>
        <div className="product-price-row">
          <span className="current-price">{price}</span>
          {oldPrice && <span className="old-price">{oldPrice}</span>}
          {saveBadge && <span className="save-badge">{saveBadge}</span>}
          {savingsLabel && <span className="savings-label">{savingsLabel}</span>}
        </div>
        {swatches && (
          <div className="product-swatches">
            {swatches.map((swatch) => (
              <span
                key={swatch.title}
                className={`swatch${swatch.active ? ' active' : ''}`}
                style={{ backgroundColor: swatch.color }}
                title={swatch.title}
              ></span>
            ))}
          </div>
        )}
        <a href={quickView} className={actionClass}>{actionLabel}</a>
      </div>
    </div>
  );
}
