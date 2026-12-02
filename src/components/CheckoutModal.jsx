/*
 * Checkout dialog of the cart page (markup of cart.html, filled in by
 * js/cart-page.js). All state lives in the Cart page; this component only
 * renders it.
 *
 * checkout = {
 *   open, alert, alertHidden, placing,
 *   subtotal, shipping, total            texts of the summary
 *   options: [{ value, label, disabled }]  delivery address choices
 *   selected                             chosen option value
 *   preview: null | 'missing' | address  what the box under the select shows
 * }
 */
const PREVIEW_STYLE = {
  fontSize: '0.8rem',
  background: 'var(--color-bg)',
  padding: '0.75rem',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-sm)',
  marginTop: '0.5rem',
  lineHeight: '1.45',
};
const PAYMENT_OPTION_STYLE = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.6rem',
  padding: '0.75rem',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
};
const SUMMARY_ROW_STYLE = { display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' };

export default function CheckoutModal({ checkout, onClose, onAddressChange, onSubmit }) {
  const { preview } = checkout;

  return (
    <div
      id="checkout-modal"
      className={`velora-modal${checkout.open ? ' is-open' : ''}`}
      hidden={!checkout.open}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="velora-modal__box" style={{ maxWidth: '600px' }}>
        <button
          type="button"
          className="velora-modal__close"
          id="close-checkout-modal"
          aria-label="Close dialog"
          onClick={onClose}
        >
          ×
        </button>
        <div className="modal-header">
          <span className="auth-pre-title">Express Checkout</span>
          <h3 id="checkout-modal-title" className="modal-title">Complete Your Order</h3>
          <p className="modal-subtitle">Review shipping destination and payment method.</p>
        </div>
        <div id="checkout-alert" className="auth-alert" hidden={checkout.alertHidden}>
          <span id="checkout-alert-text">{checkout.alert}</span>
        </div>
        <form id="checkout-form" noValidate onSubmit={onSubmit}>
          {/* Delivery Address Section */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
              <label className="form-label" htmlFor="checkout-address-select">
                {'Delivery Address '}
                <span className="required-star">*</span>
              </label>
              <a href="/profile#addresses" target="_blank" className="btn-text-link">+ Manage in Address Book</a>
            </div>
            <select
              id="checkout-address-select"
              className="form-select"
              required
              value={checkout.selected}
              onChange={(event) => onAddressChange(event.target.value)}
            >
              {checkout.options.map((option) => (
                <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
              ))}
            </select>
            <div id="checkout-address-preview" style={{ display: preview ? 'block' : 'none', ...PREVIEW_STYLE }}>
              {preview === 'missing' && (
                <span style={{ color: '#d93025' }}>
                  {'You need at least one delivery address. '}
                  <a href="/profile#addresses" target="_blank" style={{ textDecoration: 'underline' }}>
                    Click here to open Address Book in your profile.
                  </a>
                </span>
              )}
              {preview && preview !== 'missing' && (
                <>
                  <strong>{preview.recipient_name}</strong>
                  {` · Tel: ${preview.phone}`}
                  <br />
                  {`${preview.address_line1} ${preview.address_line2 || ''}, ${preview.city}, ${preview.state} ${preview.postal_code}, ${preview.country || 'USA'}`}
                </>
              )}
            </div>
          </div>
          {/* Payment Method Section */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>
              {'Payment Method '}
              <span className="required-star">*</span>
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <label style={PAYMENT_OPTION_STYLE}>
                <input type="radio" name="checkout-payment" value="Credit / Debit Card" defaultChecked className="custom-checkbox" />
                <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Credit / Debit Card (Secure Tokenized)</span>
              </label>
              <label style={PAYMENT_OPTION_STYLE}>
                <input type="radio" name="checkout-payment" value="Pay on Delivery" className="custom-checkbox" />
                <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Cash / Pay on Delivery</span>
              </label>
            </div>
          </div>
          {/* Order Summary */}
          <div style={{ background: 'var(--color-surface-alt, #f2f0eb)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <div style={SUMMARY_ROW_STYLE}>
              <span>Items Subtotal:</span>
              <strong id="checkout-sum-subtotal">{checkout.subtotal}</strong>
            </div>
            <div style={SUMMARY_ROW_STYLE}>
              <span>Express Shipping:</span>
              <strong id="checkout-sum-shipping">{checkout.shipping}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: '700', borderTop: '1px solid var(--color-border, #e8e8e1)', paddingTop: '0.5rem', marginTop: '0.4rem' }}>
              <span>Total Amount:</span>
              <strong id="checkout-sum-total">{checkout.total}</strong>
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-full" id="btn-place-order" disabled={checkout.placing}>
            <span className="btn-text">{checkout.placing ? 'Authorizing & Creating Order...' : 'Confirm & Place Order'}</span>
            <span className="btn-spinner" hidden={!checkout.placing}></span>
          </button>
        </form>
      </div>
    </div>
  );
}
