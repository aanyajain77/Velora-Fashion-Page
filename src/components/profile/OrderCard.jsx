import PageLink from '../PageLink.jsx';
import { formatPrice } from '../../lib/store.js';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300';

const shortDate = (value) => (value ? new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent');

/* Empty state of an orders list (markup of profile.js renderOrdersList()). */
export function OrdersEmpty({ active }) {
  return (
    <div className="panel-empty-state">
      <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
      </svg>
      <h3 className="empty-state-title">{active ? 'No Current Orders' : 'No Past Orders Recorded'}</h3>
      <p className="empty-state-text">
        {active ? 'You currently have no orders in progress or transit.' : 'You have no historical completed or archived orders.'}
      </p>
      <PageLink href="/home" className="btn btn-primary">Continue Shopping</PageLink>
    </div>
  );
}

/*
 * One order in the Current / Past orders lists (markup of profile.js
 * renderOrdersList()). `active` = the card is in the current-orders list.
 */
export default function OrderCard({ order, active, onCancel, onReorder, onDetails, onInvoice }) {
  const statusClass = `status-${String(order.status || '').toLowerCase()}`;

  return (
    <div className="order-card" data-order-id={order.id}>
      <div className="order-card__header">
        <div className="order-meta-group">
          <div className="order-meta-item">
            <span className="order-meta-label">Order Number</span>
            <span className="order-meta-value">{order.order_number}</span>
          </div>
          <div className="order-meta-item">
            <span className="order-meta-label">Date Placed</span>
            <span className="order-meta-value">{shortDate(order.created_at)}</span>
          </div>
          <div className="order-meta-item">
            <span className="order-meta-label">Total Amount</span>
            <span className="order-meta-value">{formatPrice(order.total_amount)}</span>
          </div>
        </div>
        <span className={`order-status-pill ${statusClass}`}>{`✦ ${order.status}`}</span>
      </div>

      <div className="order-card__body">
        <div className="order-items-list">
          {(order.items || []).map((item, index) => (
            <div className="order-item-row" key={index}>
              <div className="order-item-thumb">
                <img
                  src={item.product_image}
                  alt={item.product_name}
                  loading="lazy"
                  onError={(event) => { event.currentTarget.src = FALLBACK_IMAGE; }}
                />
              </div>
              <div className="order-item-details">
                <span className="order-item-category">{item.subcategory || 'Atelier'}</span>
                <h4 className="order-item-name">
                  <PageLink href={`/search?q=${encodeURIComponent(item.product_name)}`}>{item.product_name}</PageLink>
                </h4>
                <span className="order-item-variant">
                  {`${item.size ? 'Size: ' + item.size : ''} ${item.color ? '· Color: ' + item.color : ''} · Qty: ${item.quantity}`}
                </span>
              </div>
              <div className="order-item-pricing">{formatPrice(item.total_price || item.unit_price * item.quantity)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="order-card__footer">
        <div className="order-delivery-est">
          {order.estimated_delivery ? (
            <>
              {'Estimated Delivery: '}
              <strong>{new Date(order.estimated_delivery).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</strong>
            </>
          ) : (
            <>
              {'Payment: '}
              <strong>{`${order.payment_method} (${order.payment_status})`}</strong>
            </>
          )}
        </div>
        <div className="order-card-actions">
          {active && (order.status === 'Pending' || order.status === 'Confirmed') && (
            <button type="button" className="btn btn-secondary btn-cancel-order" data-order-id={order.id} onClick={() => onCancel(order.id)}>Cancel Order</button>
          )}
          {!active && order.status === 'Delivered' && (
            <button type="button" className="btn btn-primary btn-reorder" data-order-id={order.id} onClick={() => onReorder(order.id)}>Reorder Items</button>
          )}
          <button type="button" className="btn btn-secondary btn-view-order-details" data-order-id={order.id} onClick={() => onDetails(order.id)}>View Details</button>
          <button
            type="button"
            className="btn btn-secondary btn-open-invoice"
            data-order-id={order.id}
            title="Download printable receipt"
            onClick={() => onInvoice(order.id)}
          >
            Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

/* "Latest Order Overview" box on the Overview tab (profile.js renderRecentOverview()). */
export function RecentOrder({ order, onOpenOrders }) {
  if (!order) {
    return (
      <div className="panel-empty-state" style={{ padding: '2.5rem 1rem' }}>
        <p className="empty-state-text" style={{ marginBottom: '1rem' }}>You have not placed any orders yet. Discover our curated new arrivals.</p>
        <PageLink href="/home" className="btn btn-secondary">Explore Velora Collection</PageLink>
      </div>
    );
  }
  const count = (order.items || []).length;
  return (
    <div className="order-card" style={{ marginBottom: '0' }}>
      <div className="order-card__header">
        <div className="order-meta-group">
          <div className="order-meta-item">
            <span className="order-meta-label">Recent Order</span>
            <span className="order-meta-value">{order.order_number}</span>
          </div>
          <div className="order-meta-item">
            <span className="order-meta-label">Date</span>
            <span className="order-meta-value">{shortDate(order.created_at)}</span>
          </div>
          <div className="order-meta-item">
            <span className="order-meta-label">Total</span>
            <span className="order-meta-value">{formatPrice(order.total_amount)}</span>
          </div>
        </div>
        <span className={`order-status-pill status-${String(order.status).toLowerCase()}`}>{`✦ ${order.status}`}</span>
      </div>
      <div className="order-card__footer">
        <span>{`${count} item${count === 1 ? '' : 's'} included`}</span>
        <a href="#orders" className="btn btn-secondary" data-tab-link="orders" onClick={onOpenOrders}>View Order Tracking →</a>
      </div>
    </div>
  );
}

/* Transaction table on the Billing tab (profile.js renderBillingHistory()). */
export function BillingHistory({ orders, onInvoice }) {
  if (!orders || orders.length === 0) {
    return (
      <div className="panel-empty-state">
        <p className="empty-state-text">No invoices or billing statements available.</p>
      </div>
    );
  }
  return (
    <table className="invoice-table">
      <thead>
        <tr>
          <th>Order Number</th>
          <th>Date</th>
          <th>Payment Method</th>
          <th>Status</th>
          <th className="col-right">Amount</th>
          <th className="col-right">Receipt</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td><strong>{o.order_number}</strong></td>
            <td>{shortDate(o.created_at)}</td>
            <td>{o.payment_method || 'Credit Card'}</td>
            <td>
              <span className={`order-status-pill status-${String(o.payment_status || 'paid').toLowerCase()}`}>{o.payment_status || 'Paid'}</span>
            </td>
            <td className="col-right"><strong>{formatPrice(o.total_amount)}</strong></td>
            <td className="col-right">
              <button type="button" className="btn-text-link btn-open-invoice" data-order-id={o.id} onClick={() => onInvoice(o.id)}>View / Print</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* A list of orders, or its empty state (profile.js renderOrdersList()). */
export function OrdersList({ orders, active, onCancel, onReorder, onDetails, onInvoice }) {
  if (!orders || orders.length === 0) return <OrdersEmpty active={active} />;
  return orders.map((order) => (
    <OrderCard
      key={order.id}
      order={order}
      active={active}
      onCancel={onCancel}
      onReorder={onReorder}
      onDetails={onDetails}
      onInvoice={onInvoice}
    />
  ));
}
