/* Empty state of the Address Book (profile.js renderAddresses()). */
export function AddressesEmpty({ onAdd }) {
  return (
    <div className="panel-empty-state" style={{ gridColumn: '1 / -1' }}>
      <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
      <h3 className="empty-state-title">No Delivery Addresses Saved</h3>
      <p className="empty-state-text">Add your delivery destination for expedited checkout on future orders.</p>
      <button type="button" className="btn btn-primary" id="btn-empty-add-addr" onClick={onAdd}>+ Add Delivery Address</button>
    </div>
  );
}

/* One saved delivery address (profile.js renderAddresses()). */
export default function AddressCard({ addr, onEdit, onDelete, onSetDefault }) {
  return (
    <div className={`address-card ${addr.is_default ? 'is-default' : ''}`} data-address-id={addr.id}>
      {addr.is_default && <span className="address-default-badge">Primary Destination</span>}
      <h4 className="address-recipient">{addr.recipient_name}</h4>
      <div className="address-lines">
        {addr.address_line1}
        <br />
        {addr.address_line2 && (
          <>
            {addr.address_line2}
            <br />
          </>
        )}
        {`${addr.city}, ${addr.state} ${addr.postal_code}`}
        <br />
        {addr.country || 'United States'}
      </div>
      <div className="address-phone">{`Phone: ${addr.phone}`}</div>
      <div className="address-actions">
        <button type="button" className="btn-text-link btn-edit-address" data-id={addr.id} onClick={() => onEdit(addr.id)}>Edit</button>
        <span>·</span>
        <button
          type="button"
          className="btn-text-link btn-delete-address"
          data-id={addr.id}
          style={{ color: '#d93025' }}
          onClick={() => onDelete(addr.id)}
        >
          Delete
        </button>
        {!addr.is_default && (
          <>
            <span style={{ marginLeft: 'auto' }}></span>
            <button type="button" className="btn-text-link btn-set-default" data-id={addr.id} onClick={() => onSetDefault(addr.id)}>Set as Default</button>
          </>
        )}
      </div>
    </div>
  );
}
