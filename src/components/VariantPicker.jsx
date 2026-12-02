import { forwardRef } from 'react';
import { createPortal } from 'react-dom';
import { Products } from '../lib/products.js';
import { formatPrice } from '../lib/store.js';

/*
 * Size / colour / quantity picker shown before a product with options is
 * added to the bag (markup of js/cart-ui.js buildPicker()).
 */
const VariantPicker = forwardRef(function VariantPicker(
  { state, onClose, onSelectSize, onSelectColor, onStep, onConfirm },
  ref
) {
  const { product, size, color, qty, error, hidden, open } = state;

  return createPortal(
    <div
      ref={ref}
      className={`velora-modal${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Choose options"
      hidden={hidden}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="velora-modal__box">
        <button type="button" className="velora-modal__close" aria-label="Close" onClick={onClose}>×</button>
        <div className="velora-picker">
          <div className="velora-picker__media">
            <img className="velora-picker__img" alt={product.alt || product.name} src={product.image} />
          </div>
          <div className="velora-picker__body">
            <span className="velora-picker__category">{product.subcategory || ''}</span>
            <h3 className="velora-picker__name">{product.name}</h3>
            <div className="velora-picker__price-row">
              <span className="velora-picker__price">{formatPrice(product.price)}</span>
              <span className="velora-picker__compare" hidden={!product.compareAtPrice}>
                {product.compareAtPrice ? formatPrice(product.compareAtPrice) : ''}
              </span>
            </div>

            <div className="velora-picker__group" hidden={product.sizes.length === 0}>
              <span className="velora-picker__label">{`${Products.sizeLabel(product)}${size ? `: ${size}` : ''}`}</span>
              <div className="velora-picker__options" role="radiogroup">
                {product.sizes.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`velora-option${value === size ? ' is-selected' : ''}`}
                    data-size={value}
                    role="radio"
                    aria-checked={value === size ? 'true' : 'false'}
                    onClick={() => onSelectSize(value)}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="velora-picker__group" hidden={product.colors.length === 0}>
              <span className="velora-picker__label">{`Colour${color ? `: ${color}` : ''}`}</span>
              <div className="velora-picker__options velora-picker__options--swatches" role="radiogroup">
                {product.colors.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={`velora-swatch${item.name === color ? ' is-selected' : ''}`}
                    data-color={item.name}
                    role="radio"
                    aria-checked={item.name === color ? 'true' : 'false'}
                    style={{ backgroundColor: item.hex }}
                    title={item.name}
                    aria-label={item.name}
                    onClick={() => onSelectColor(item.name)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="velora-picker__group">
              <span className="velora-picker__label">Quantity</span>
              <div className="velora-qty">
                <button
                  type="button"
                  className="velora-qty__btn"
                  data-step="-1"
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => onStep(-1)}
                >
                  −
                </button>
                <span className="velora-qty__value" aria-live="polite">{String(qty)}</span>
                <button
                  type="button"
                  className="velora-qty__btn"
                  data-step="1"
                  aria-label="Increase quantity"
                  disabled={qty >= 10}
                  onClick={() => onStep(1)}
                >
                  +
                </button>
              </div>
            </div>

            <p className="velora-picker__error" aria-live="assertive" hidden={!error}>{error}</p>
            <button type="button" className="velora-picker__add" onClick={onConfirm}>Add to Bag</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
});

export default VariantPicker;
