import { formatPrice } from '../../lib/store.js';

const ROW = { display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' };
const HEADING = { fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem', color: '#777' };
const LABEL = { textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em', color: '#777' };

/* Body of the "Order Specifications" dialog (profile.js openOrderDetailsModal()). */
export function OrderDetails({ order }) {
  const dateStr = order.created_at
    ? new Date(order.created_at).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : 'Recent';
  const addr = order.shipping_address || {};

  return (
    <>
      <div style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
        <div style={ROW}>
          <span>Status:</span>
          <span className={`order-status-pill status-${String(order.status).toLowerCase()}`}>{`✦ ${order.status}`}</span>
        </div>
        <div style={ROW}>
          <span>Placed On:</span>
          <strong>{dateStr}</strong>
        </div>
        <div style={ROW}>
          <span>Payment:</span>
          <strong>{`${order.payment_method} · ${order.payment_status}`}</strong>
        </div>
        {order.tracking_number && (
          <div style={{ ...ROW, background: '#fcfcf9', padding: '0.6rem', border: '1px solid #e8e8e1' }}>
            <span>Tracking Carrier:</span>
            <strong>{`${order.tracking_carrier} (#${order.tracking_number})`}</strong>
          </div>
        )}
      </div>

      <h4 style={HEADING}>Delivery Address:</h4>
      <div style={{ fontSize: '0.85rem', marginBottom: '1.5rem', lineHeight: '1.45', background: '#fcfcf9', padding: '0.8rem', border: '1px solid #e8e8e1' }}>
        <strong>{String(addr.recipient_name)}</strong>
        <br />
        {`${addr.address_line1} ${addr.address_line2 || ''}`}
        <br />
        {`${addr.city}, ${addr.state} ${addr.postal_code}`}
        <br />
        {`Tel: ${addr.phone || 'N/A'}`}
      </div>

      <h4 style={HEADING}>Items in Order:</h4>
      <div style={{ marginBottom: '1.5rem' }}>
        {(order.items || []).map((item, index) => (
          <div className="order-item-row" style={{ padding: '0.75rem 0', borderBottom: '1px solid #f2f0eb' }} key={index}>
            <div className="order-item-thumb">
              <img src={item.product_image} alt={item.product_name} />
            </div>
            <div className="order-item-details">
              <span className="order-item-category">{item.subcategory || ''}</span>
              <h4 className="order-item-name">{item.product_name}</h4>
              <span className="order-item-variant">
                {`${item.size ? 'Size: ' + item.size : ''} ${item.color ? '· ' + item.color : ''} · Qty: ${item.quantity}`}
              </span>
            </div>
            <div className="order-item-pricing">{formatPrice(item.total_price || item.unit_price * item.quantity)}</div>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #e8e8e1', paddingTop: '0.75rem', fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <span>Subtotal:</span>
          <span>{formatPrice(order.subtotal)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <span>Shipping:</span>
          <span>{order.shipping_fee === 0 ? 'Complimentary' : formatPrice(order.shipping_fee)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: '700', borderTop: '1px solid #1a1a1a', paddingTop: '0.5rem' }}>
          <span>Total:</span>
          <span>{formatPrice(order.total_amount)}</span>
        </div>
      </div>
    </>
  );
}

/* Printable invoice (profile.js openInvoiceModal()). */
export function Invoice({ order }) {
  const dateStr = order.created_at
    ? new Date(order.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : '2026';
  const addr = order.shipping_address || {};

  return (
    <>
      <div className="invoice-header">
        <div>
          <div className="invoice-brand">Velora</div>
          <p style={{ fontSize: '0.75rem', color: '#666', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Luxury Apparel & Atelier</p>
          <p style={{ fontSize: '0.75rem', color: '#888', marginTop: '0.4rem' }}>
            740 Fifth Avenue, New York, NY 10019
            <br />
            concierge@velorafashion.com
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: '400', textTransform: 'uppercase' }}>Official Invoice</h2>
          <p style={{ fontSize: '0.85rem', fontWeight: '600', marginTop: '0.3rem' }}>{`#${order.order_number}`}</p>
          <p style={{ fontSize: '0.75rem', color: '#666' }}>{`Date: ${dateStr}`}</p>
          <p style={{ fontSize: '0.75rem', color: '#666' }}>{`Ref: ${order.transaction_ref || 'TXN-DIRECT'}`}</p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '0.85rem' }}>
        <div>
          <strong style={LABEL}>Billed & Shipped To:</strong>
          <br />
          <strong>{addr.recipient_name || 'Client'}</strong>
          <br />
          {addr.address_line1 || ''}
          <br />
          {addr.address_line2 && (
            <>
              {addr.address_line2}
              <br />
            </>
          )}
          {`${addr.city || ''}, ${addr.state || ''} ${addr.postal_code || ''}`}
          <br />
          {addr.country || 'United States'}
          <br />
          {`Tel: ${addr.phone || 'N/A'}`}
        </div>
        <div style={{ textAlign: 'right' }}>
          <strong style={LABEL}>Payment Information:</strong>
          <br />
          {'Method: '}
          <strong>{order.payment_method}</strong>
          <br />
          {'Payment Status: '}
          <strong>{order.payment_status}</strong>
          <br />
          {'Fulfillment: '}
          <strong>{order.status}</strong>
        </div>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Item & Specifications</th>
            <th style={{ textAlign: 'center' }}>Qty</th>
            <th className="col-right">Unit Price</th>
            <th className="col-right">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {(order.items || []).map((item, index) => (
            <tr key={index}>
              <td>
                <strong>{item.product_name}</strong>
                <br />
                <span style={{ fontSize: '0.75rem', color: '#777' }}>
                  {`${item.size ? 'Size: ' + item.size : ''} ${item.color ? '· Color: ' + item.color : ''}`}
                </span>
              </td>
              <td style={{ textAlign: 'center' }}>{item.quantity}</td>
              <td className="col-right">{formatPrice(item.unit_price)}</td>
              <td className="col-right"><strong>{formatPrice(item.total_price || item.unit_price * item.quantity)}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="invoice-summary-row">
        <table className="invoice-summary-table">
          <tbody>
            <tr>
              <td>Items Subtotal:</td>
              <td className="col-right">{formatPrice(order.subtotal)}</td>
            </tr>
            <tr>
              <td>Express Insured Shipping:</td>
              <td className="col-right">{order.shipping_fee === 0 ? 'Complimentary' : formatPrice(order.shipping_fee)}</td>
            </tr>
            <tr className="invoice-total-row">
              <td>Grand Total:</td>
              <td className="col-right">{formatPrice(order.total_amount)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e8e8e1', fontSize: '0.72rem', color: '#888', textAlign: 'center' }}>
        Thank you for choosing Velora. All atelier collections are protected by our 30-day luxury return guarantee.
      </div>
    </>
  );
}
