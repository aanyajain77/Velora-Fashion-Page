import PageLink from './PageLink.jsx';
import useStore from '../hooks/useStore.js';
import { watchImage } from '../hooks/usePageEffects.js';
import { useShopUI } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';
import { Cart, Wishlist, formatPrice } from '../lib/store.js';

const HEART_PATH = 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z';

function isOnSale(product) {
  return product.compareAtPrice != null && product.compareAtPrice > product.price;
}

/*
 * Product card of the search page (markup of js/search-page.js buildCard()).
 * Unlike the cards written into the other pages, it is built from the catalog
 * entry. The heart and the saved / in-bag state are the ones wishlist-ui.js
 * and app.js added to every card.
 */
export default function SearchCard({ product }) {
  useStore();
  const { requestAdd, toggleWishlist } = useShopUI();

  const wished = Wishlist.has(product.id);
  const inCart = Cart.has(product.id);
  const badge = product.badge || (isOnSale(product) ? `-${Products.discountPercent(product)}%` : '');
  const url = Products.url(product);

  return (
    <div
      className={`product-card search-card${wished ? ' in-wishlist' : ''}${inCart ? ' in-cart' : ''}`}
      data-product-id={product.id}
    >
      <div className="product-image-box">
        {badge && <span className="product-badge">{badge}</span>}
        <PageLink className="search-card__link" href={url} aria-label={product.name}>
          <img ref={watchImage} src={product.image} alt={product.alt || product.name} loading="lazy" decoding="async" />
        </PageLink>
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
      </div>
      <div className="product-content">
        <span className="product-category">{product.subcategory || product.category}</span>
        <h3 className="product-name">
          <PageLink href={url} title={product.name}>{product.name}</PageLink>
        </h3>
        <div className="product-price">
          {formatPrice(product.price)}
          {isOnSale(product) && <span className="search-card__compare">{formatPrice(product.compareAtPrice)}</span>}
        </div>
        <div className="rating-row">
          <span className="stars">★★★★★</span>
          <span>{`(${product.reviews || 0})`}</span>
        </div>
        <button
          className="add-cart-btn"
          type="button"
          onClick={(event) => {
            event.preventDefault();
            requestAdd(product);
          }}
        >
          {inCart ? 'Add Another to Bag' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
