import { useShopUI } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';

/*
 * Product quick-view modal (Accessories page). It is a pure-CSS modal: it
 * shows while the URL fragment is its id (":target") and its × link closes
 * it by pointing the fragment elsewhere.
 *
 * "Add to Bag" behaves as in js/cart-ui.js: the modal closes through its own
 * close link, then the product is added (or the options picker opens when the
 * product needs a size/colour).
 */
export default function QuickViewModal({
  id, productId, closeHref, image, alt, tag, title, price, oldPrice, stock, description, addLabel, addHref,
}) {
  const { requestAdd } = useShopUI();

  function handleAdd(event) {
    event.preventDefault();
    const modal = event.currentTarget.closest('.modal-overlay');
    const active = modal.querySelector('.size-btn.active');
    const preset = { size: active ? active.textContent.trim() : '' };
    if (window.location.hash === `#${id}`) window.location.hash = closeHref === '#' ? '' : closeHref;
    requestAdd(Products.get(productId), preset);
  }

  return (
    <div id={id} className="modal-overlay" data-product-id={productId}>
      <div className="modal-box">
        <a href={closeHref} className="modal-close" aria-label="Close Modal">×</a>
        <div className="quickview-grid">
          <img src={image} alt={alt} className="quickview-img" />
          <div className="quickview-details">
            <span className="quickview-tag">{tag}</span>
            <h2 className="quickview-title">{title}</h2>
            <div className="quickview-price-row">
              <span className="quickview-price">{price}</span>
              {oldPrice && <span className="old-price">{oldPrice}</span>}
            </div>
            <div className="quickview-stock">{stock}</div>
            <p className="quickview-desc">{description}</p>
            <a href={addHref} className="btn-add-cart" onClick={handleAdd}>{addLabel}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
