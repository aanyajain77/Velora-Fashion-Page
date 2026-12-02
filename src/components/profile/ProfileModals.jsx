import { OrderDetails, Invoice } from './OrderDocuments.jsx';

/*
 * The six dialogs of the profile page (markup of profile.html). All state and
 * behaviour live in the Profile page; this component only renders them.
 */
export default function ProfileModals({
  address, addressFormRef, onAddressField, onSaveAddress, onCloseAddress,
  deleteAddress, onConfirmDeleteAddress, onCloseDeleteAddress,
  orderDetails, onCloseOrderDetails, onOrderDetailsInvoice,
  invoice, onCloseInvoice,
  config, onConfigField, onSaveConfig, onResetConfig, onCloseConfig,
  deleteAccount, onDeleteAccountTyped, onConfirmDeleteAccount, onCloseDeleteAccount,
}) {
  return (
    <>
      {/* Address Add / Edit Modal */}
      <div
        id="address-modal"
        className={`velora-modal${address.open ? ' is-open' : ''}`}
        hidden={!address.open}
        role="dialog"
        aria-modal="true"
        aria-labelledby="address-modal-title"
      >
        <div className="velora-modal__box" style={{ maxWidth: '560px' }}>
          <button
            type="button"
            className="velora-modal__close"
            id="close-address-modal"
            onClick={onCloseAddress}
            aria-label="Close dialog"
          >
            ×
          </button>
          <div className="modal-header">
            <h3 id="address-modal-title" className="modal-title">{address.title}</h3>
            <p className="modal-subtitle">Ensure exact delivery details for uninterrupted shipping.</p>
          </div>
          <div id="address-form-alert" className="auth-alert" hidden={address.alertHidden}>
            <span id="address-form-alert-text">{address.alertText}</span>
          </div>
          <form id="address-form" ref={addressFormRef} noValidate onSubmit={onSaveAddress}>
            <input type="hidden" id="address-id-field" value={address.id} onChange={() => {}} />
            <div className="profile-form-grid" style={{ marginBottom: '1.25rem' }}>
              <div className="form-group profile-form-full">
                <label className="form-label" htmlFor="addr-name">
                  {'Recipient Full Name '}
                  <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  id="addr-name"
                  value={address.fields.recipient_name}
                  onChange={(event) => onAddressField('recipient_name', event.target.value)}
                  className="form-input"
                  required
                  placeholder="e.g. Eleanor Vance"
                />
              </div>
              <div className="form-group profile-form-full">
                <label className="form-label" htmlFor="addr-phone">
                  {'Contact Phone Number '}
                  <span className="required-star">*</span>
                </label>
                <input
                  type="tel"
                  id="addr-phone"
                  value={address.fields.phone}
                  onChange={(event) => onAddressField('phone', event.target.value)}
                  className="form-input"
                  required
                  placeholder="+1 (555) 019-2834"
                />
              </div>
              <div className="form-group profile-form-full">
                <label className="form-label" htmlFor="addr-line1">
                  {'Street Address '}
                  <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  id="addr-line1"
                  value={address.fields.address_line1}
                  onChange={(event) => onAddressField('address_line1', event.target.value)}
                  className="form-input"
                  required
                  placeholder="740 Fifth Avenue"
                />
              </div>
              <div className="form-group profile-form-full">
                <label className="form-label" htmlFor="addr-line2">
                  {'Apartment, Suite, Unit '}
                  <span className="optional-tag">(Optional)</span>
                </label>
                <input type="text" id="addr-line2" className="form-input" value={address.fields.address_line2} onChange={(event) => onAddressField('address_line2', event.target.value)} placeholder="Apt 14B" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="addr-city">
                  {'City '}
                  <span className="required-star">*</span>
                </label>
                <input type="text" id="addr-city" className="form-input" value={address.fields.city} onChange={(event) => onAddressField('city', event.target.value)} required placeholder="New York" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="addr-state">
                  {'State / Province '}
                  <span className="required-star">*</span>
                </label>
                <input type="text" id="addr-state" className="form-input" value={address.fields.state} onChange={(event) => onAddressField('state', event.target.value)} required placeholder="NY" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="addr-postal">
                  {'Postal Code '}
                  <span className="required-star">*</span>
                </label>
                <input type="text" id="addr-postal" className="form-input" value={address.fields.postal_code} onChange={(event) => onAddressField('postal_code', event.target.value)} required placeholder="10019" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="addr-country">
                  {'Country '}
                  <span className="required-star">*</span>
                </label>
                <select
                  id="addr-country"
                  className="form-select"
                  value={address.fields.country}
                  onChange={(event) => onAddressField('country', event.target.value)}
                >
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="France">France</option>
                  <option value="Germany">Germany</option>
                  <option value="Italy">Italy</option>
                </select>
              </div>
            </div>
            <div className="form-checkbox-group" style={{ marginBottom: '1.5rem' }}>
              <input
                type="checkbox"
                id="addr-default"
                className="custom-checkbox"
                checked={address.fields.is_default}
                onChange={(event) => onAddressField('is_default', event.target.checked)}
              />
              <label htmlFor="addr-default" className="checkbox-label">Make this my primary delivery address</label>
            </div>
            <div className="form-actions-row">
              <button type="button" className="btn btn-secondary" id="cancel-address-btn" onClick={onCloseAddress}>Cancel</button>
              <button type="submit" className="btn btn-primary" id="save-address-btn">
                <span className="btn-text">Save Address</span>
                <span className="btn-spinner" hidden></span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Delete Address Confirmation Modal */}
      <div
        id="delete-confirm-modal"
        className={`velora-modal${deleteAddress.open ? ' is-open' : ''}`}
        hidden={!deleteAddress.open}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-confirm-title"
      >
        <div className="velora-modal__box" style={{ maxWidth: '440px' }}>
          <button
            type="button"
            className="velora-modal__close"
            id="close-delete-modal"
            onClick={onCloseDeleteAddress}
            aria-label="Close dialog"
          >
            ×
          </button>
          <div className="modal-header">
            <h3 id="delete-confirm-title" className="modal-title">Delete Address</h3>
            <p className="modal-subtitle" id="delete-confirm-desc">Are you sure you want to remove this delivery address from your account?</p>
          </div>
          <div className="form-actions-row" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn-secondary" id="cancel-delete-btn" onClick={onCloseDeleteAddress}>Cancel</button>
            <button
              type="button"
              className="btn btn-primary"
              id="confirm-delete-btn"
              onClick={onConfirmDeleteAddress}
              style={{ background: '#c5221f', borderColor: '#c5221f' }}
            >
              Delete Address
            </button>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      <div
        id="order-details-modal"
        className={`velora-modal${orderDetails.open ? ' is-open' : ''}`}
        hidden={!orderDetails.open}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
      >
        <div className="velora-modal__box" style={{ maxWidth: '680px' }}>
          <button
            type="button"
            className="velora-modal__close"
            id="close-order-modal"
            onClick={onCloseOrderDetails}
            aria-label="Close dialog"
          >
            ×
          </button>
          <div
            className="modal-header"
            style={{ textAlign: 'left', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}
          >
            <span className="order-meta-label" id="modal-order-number-label">
              {orderDetails.order ? `Order Reference: ${orderDetails.order.order_number}` : 'Order #VEL-2026-00000'}
            </span>
            <h3 id="order-details-title" className="modal-title" style={{ marginTop: '0.25rem' }}>Order Specifications</h3>
          </div>
          <div id="order-details-body" style={{ padding: '1.25rem 0' }}>
            {orderDetails.order && <OrderDetails order={orderDetails.order} />}
          </div>
          <div className="form-actions-row">
            <button type="button" className="btn btn-secondary" id="close-order-details-btn" onClick={onCloseOrderDetails}>Close</button>
            <button type="button" className="btn btn-primary" id="btn-print-order-receipt" onClick={onOrderDetailsInvoice}>Download Invoice</button>
          </div>
        </div>
      </div>

      {/* Printable Invoice Modal */}
      <div id="invoice-modal" className={`velora-modal${invoice.open ? ' is-open' : ''}`} hidden={!invoice.open} role="dialog" aria-modal="true">
        <div className="velora-modal__box" style={{ maxWidth: '780px' }}>
          <button
            type="button"
            className="velora-modal__close"
            id="close-invoice-modal"
            onClick={onCloseInvoice}
            aria-label="Close dialog"
          >
            ×
          </button>
          <div id="invoice-content" className="invoice-box">
            {invoice.order && <Invoice order={invoice.order} />}
          </div>
          <div className="form-actions-row invoice-actions-print" style={{ paddingTop: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" id="close-invoice-btn" onClick={onCloseInvoice}>Close</button>
            <button type="button" className="btn btn-primary" id="btn-trigger-print" onClick={() => window.print()}>Print / Save as PDF</button>
          </div>
        </div>
      </div>

      {/* Supabase Configuration Modal */}
      <div id="supabase-config-modal" className={`velora-modal${config.open ? ' is-open' : ''}`} hidden={!config.open} role="dialog" aria-modal="true">
        <div className="velora-modal__box" style={{ maxWidth: '520px' }}>
          <button
            type="button"
            className="velora-modal__close"
            id="close-config-modal"
            onClick={onCloseConfig}
            aria-label="Close dialog"
          >
            ×
          </button>
          <div className="modal-header">
            <h3 className="modal-title">Supabase Setup</h3>
            <p className="modal-subtitle">Connect your live Supabase cloud instance. Settings persist in local storage.</p>
          </div>
          <form id="supabase-config-form" onSubmit={onSaveConfig}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label" htmlFor="cfg-supabase-url">Project URL</label>
              <input
                type="url"
                id="cfg-supabase-url"
                value={config.url}
                onChange={(event) => onConfigField('url', event.target.value)}
                className="form-input"
                placeholder="https://your-project.supabase.co"
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" htmlFor="cfg-supabase-anon">Anon Public Key</label>
              <input
                type="text"
                id="cfg-supabase-anon"
                value={config.anon}
                onChange={(event) => onConfigField('anon', event.target.value)}
                className="form-input"
                placeholder="eyJhbGciOi..."
                required
              />
            </div>
            <div className="form-actions-row">
              <button type="button" className="btn btn-secondary" id="reset-config-btn" onClick={onResetConfig}>Use Demo Local Mode</button>
              <button type="submit" className="btn btn-primary">Save & Connect</button>
            </div>
          </form>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      <div id="delete-account-modal" className={`velora-modal${deleteAccount.open ? ' is-open' : ''}`} hidden={!deleteAccount.open} role="dialog" aria-modal="true">
        <div className="velora-modal__box" style={{ maxWidth: '480px' }}>
          <button type="button" className="velora-modal__close" id="close-del-acc-modal" onClick={onCloseDeleteAccount}>×</button>
          <div className="modal-header">
            <h3 className="modal-title" style={{ color: '#c5221f' }}>Confirm Account Deletion</h3>
            <p className="modal-subtitle">
              This action is permanent and cannot be undone. All saved addresses, preferences, and profile data will be permanently purged.
            </p>
          </div>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" htmlFor="delete-confirm-type">Type "DELETE" below to confirm:</label>
            <input
              type="text"
              id="delete-confirm-type"
              className="form-input"
              placeholder="DELETE"
              value={deleteAccount.typed}
              onChange={(event) => onDeleteAccountTyped(event.target.value)}
            />
          </div>
          <div className="form-actions-row" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn-secondary" id="cancel-del-acc-btn" onClick={onCloseDeleteAccount}>Keep Account</button>
            <button
              type="button"
              className="btn btn-primary"
              id="confirm-del-acc-btn"
              disabled={deleteAccount.typed.trim() !== 'DELETE'}
              onClick={onConfirmDeleteAccount}
              style={{ background: '#c5221f', borderColor: '#c5221f' }}
            >
              Erase Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
