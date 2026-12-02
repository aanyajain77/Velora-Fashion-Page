import { useState } from 'react';
import { useShopUI } from '../context/ShopUIContext.jsx';
import { Products } from '../lib/products.js';

/*
 * Product quick-view modal of the Footwear and Sale pages. Like the other
 * quick views it is a pure-CSS modal: it shows while the URL fragment is its
 * id (":target") and its × link closes it by pointing the fragment elsewhere.
 *
 * Behaviour of js/cart-ui.js:
 *   - the size buttons (Footwear) are selectable; `defaultSize` is the one
 *     the original markup had pre-selected
 *   - "Add to Cart" closes the modal through its own close link, then adds the
 *     product with the selected size (or opens the options picker when the
 *     product still needs a choice)
 *
 * `strikePrice` is the crossed-out original price shown on Sale deals.
 */
const STRIKE_STYLE = { fontSize: '0.9rem', color: '#999', textDecoration: 'line-through', marginLeft: '0.5rem' };

export default function ProductQuickView({
  id, productId, closeHref, image, alt, category, title, price, strikePrice, description, sizeLabel, sizes, defaultSize = '',
  addLabel,
}) {
  const { requestAdd } = useShopUI();
  const [size, setSize] = useState(defaultSize);

  function handleAdd(event) {
    event.preventDefault();
    if (window.location.hash === `#${id}`) window.location.hash = closeHref === '#' ? '' : closeHref;
    requestAdd(Products.get(productId), { size });
  }

  return (
    <div id={id} className="modal-overlay" data-product-id={productId}>
      <div className="modal-box">
        <a href={closeHref} className="modal-close" aria-label="Close Modal">×</a>
        <div className="quickview-grid">
          <div className="quickview-media">
            <img src={image} alt={alt} />
          </div>
          <div className="quickview-details">
            <span className="quickview-category">{category}</span>
            <h3 className="quickview-title">{title}</h3>
            {strikePrice ? (
              <div className="quickview-price">
                {`${price} `}
                <span style={STRIKE_STYLE}>{strikePrice}</span>
              </div>
            ) : (
              <div className="quickview-price">{price}</div>
            )}
            <p className="quickview-desc">{description}</p>
            {sizes && (
              <div className="size-selector">
                <span className="size-selector-label">{sizeLabel}</span>
                <div className="size-options">
                  {sizes.map((value) => (
                    <button
                      key={value}
                      className={`size-btn${value === size ? ' active' : ''}`}
                      onClick={(event) => {
                        event.preventDefault();
                        setSize(value);
                      }}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <button className="btn-add-cart" onClick={handleAdd}>{addLabel}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
