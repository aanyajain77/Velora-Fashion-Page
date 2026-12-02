import { useEffect, useRef, useState } from 'react';
import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import { useStoreTick } from '../hooks/useStore.js';
import { useShopUI } from '../context/ShopUIContext.jsx';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AuthModal from '../components/AuthModal.jsx';
import PageLink from '../components/PageLink.jsx';
import CartLine from '../components/CartLine.jsx';
import CheckoutModal from '../components/CheckoutModal.jsx';
import { Auth, initAuthWatcher } from '../lib/auth.js';
import { DB } from '../lib/db.js';
import { Cart as CartStore, formatPrice } from '../lib/store.js';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';
import profileCss from '../styles/profile_style.css?url';

// Same Google Fonts request the original cart.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

const FREE_SHIPPING_FROM = 99;   // matches the site's "Free shipping above $99" banner
const SHIPPING_FEE = 10;

function shippingFor(subtotal) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}

const INITIAL_CHECKOUT = {
  open: false,
  alert: '',        // last alert text (kept while hidden, as in the original)
  alertHidden: true,
  placing: false,
  subtotal: '$0.00',
  shipping: 'Free',
  total: '$0.00',
  options: [{ value: '', label: 'Select a saved delivery address...', disabled: true }],
  selected: '',
  preview: null,
};

/*
 * Cart page (behaviour of js/cart-page.js): renders the bag from the Cart
 * store, handles quantity changes and removals, keeps itself in sync with
 * changes made elsewhere (other tabs included), and runs the checkout dialog.
 */
export default function Cart() {
  const ready = usePageHead({
    title: 'Your Bag | Velora',
    stylesheets: [FONTS, styleCss, veloraAppCss, profileCss],
  });
  usePageEffects(ready);
  const { toast } = useShopUI();
  const tick = useStoreTick(['cart']);

  // This page loaded js/auth.js, which keeps the profile in step with the session.
  useEffect(() => initAuthWatcher(), []);

  // As in the original, the page first appears as written in the markup
  // (empty state, "0 items") and the bag is filled in right after.
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (ready) setStarted(true);
  }, [ready]);

  const items = started ? CartStore.items() : [];
  const count = started ? CartStore.count() : 0;
  const subtotal = started ? CartStore.subtotal() : 0;
  const shipping = shippingFor(subtotal);
  const total = Math.round((subtotal + shipping) * 100) / 100;
  const itemsLabel = count === 1 ? '1 item' : `${count} items`;

  let shipNote = '';
  if (started) {
    if (shipping > 0) {
      const remaining = Math.round((FREE_SHIPPING_FROM - subtotal) * 100) / 100;
      shipNote = `Add ${formatPrice(remaining)} more for free shipping.`;
    } else {
      shipNote = items.length ? 'You qualify for free shipping.' : '';
    }
  }

  useEffect(() => {
    if (started) document.title = count ? `Your Bag (${count}) | Velora` : 'Your Bag | Velora';
  });

  function handleClear(event) {
    event.preventDefault();
    if (CartStore.isEmpty()) return;
    if (window.confirm('Remove every item from your bag?')) {
      CartStore.clear();
      toast('Your bag is now empty.');
    }
  }

  // ------------------------------------------------------------ checkout
  const [checkout, setCheckout] = useState(INITIAL_CHECKOUT);
  const addresses = useRef([]);

  async function openCheckout() {
    if (CartStore.isEmpty()) return;
    const isAuth = await Auth.isLoggedIn();
    if (!isAuth) {
      toast('Please sign in or create an account to proceed to checkout.', {
        actionLabel: 'Sign In',
        actionHref: '/login?redirect=/cart',
      });
      return;
    }

    // Populate Totals
    const sub = CartStore.subtotal();
    const ship = shippingFor(sub);
    const sum = Math.round((sub + ship) * 100) / 100;
    setCheckout((c) => ({
      ...c,
      subtotal: formatPrice(sub),
      shipping: ship === 0 ? 'Complimentary' : formatPrice(ship),
      total: formatPrice(sum),
      options: [{ value: '', label: 'Loading saved addresses...', disabled: true }],
      selected: '',
    }));

    // Load Addresses
    try {
      addresses.current = await DB.getAddresses();
    } catch (e) {
      addresses.current = [];
    }
    const list = addresses.current;

    if (!list.length) {
      setCheckout((c) => ({
        ...c,
        options: [{ value: '__add_new__', label: 'No saved address found. Click here to add in Profile' }],
        selected: '__add_new__',
        preview: 'missing',
        alertHidden: true,
        open: true,
      }));
      return;
    }

    // The default address is pre-selected (otherwise the first one).
    let selected = list[0].id;
    list.forEach((a, idx) => {
      if (a.is_default || idx === 0) selected = a.id;
    });
    setCheckout((c) => ({
      ...c,
      options: list.map((a) => ({
        value: a.id,
        label: `${a.recipient_name} — ${a.address_line1}, ${a.city} ${a.is_default ? '(Default)' : ''}`,
      })),
      selected,
      preview: list.find((a) => a.id === selected) || null,
      alertHidden: true,
      open: true,
    }));
  }

  function handleAddressChange(value) {
    if (value === '__add_new__') {
      setCheckout((c) => ({ ...c, selected: value }));
      window.open('/profile#addresses', '_blank');
      return;
    }
    setCheckout((c) => ({ ...c, selected: value, preview: addresses.current.find((a) => a.id === value) || null }));
  }

  function closeCheckout() {
    setCheckout((c) => ({ ...c, open: false }));
  }

  async function handlePlaceOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setCheckout((c) => ({ ...c, alertHidden: true }));

    const selectedAddr = addresses.current.find((a) => a.id === checkout.selected);
    if (!selectedAddr) {
      setCheckout((c) => ({ ...c, alert: 'Please choose a valid delivery address or add one in your profile.', alertHidden: false }));
      return;
    }

    const paymentRadio = form.querySelector('input[name="checkout-payment"]:checked');
    const paymentMethod = paymentRadio ? paymentRadio.value : 'Credit / Debit Card';

    setCheckout((c) => ({ ...c, placing: true }));

    try {
      const newOrder = await DB.createOrder({
        address: selectedAddr,
        paymentMethod: paymentMethod,
      });

      setCheckout((c) => ({ ...c, open: false }));

      toast(`✦ Order ${newOrder.order_number} confirmed! Thank you for choosing Velora.`, {
        actionLabel: 'View Order',
        actionHref: '/profile#orders',
        duration: 8000,
      });

      setTimeout(() => {
        window.location.href = '/profile#orders';
      }, 1200);
    } catch (err) {
      setCheckout((c) => ({ ...c, alert: err.message || 'Failed to place order.', alertHidden: false, placing: false }));
    }
  }

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header aboutHref="/home#testimonials" />

      {/* Shopping Bag */}
      <main className="cart-section">
        <div className="container">
          <div className="cart-header">
            <h1 className="section-title">Your Bag</h1>
            <span className="cart-count-label" id="cart-count-label">{itemsLabel}</span>
          </div>
          {/* Empty state */}
          <div className="cart-empty" id="cart-empty" hidden={items.length > 0}>
            <svg
              className="cart-empty__icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <h2 className="cart-empty__title">Your bag is empty</h2>
            <p className="cart-empty__text">Discover the latest arrivals and add your favourites to your bag.</p>
            <PageLink href="/home" className="btn btn-primary">Continue Shopping</PageLink>
          </div>
          {/* Items + summary */}
          <div className="cart-layout" id="cart-layout" hidden={items.length === 0}>
            <div className="cart-items-col">
              {/* The lines are rebuilt on every cart change, as the original script did */}
              <ul className="cart-items" id="cart-items" aria-label="Items in your bag">
                {items.map((item) => <CartLine key={`${tick}:${item.key}`} item={item} />)}
              </ul>
              <div className="cart-actions">
                <PageLink href="/home" className="btn-link">← Continue Shopping</PageLink>
                <button type="button" className="btn-link" id="cart-clear" onClick={handleClear}>Clear Bag</button>
              </div>
            </div>
            <aside className="cart-summary" aria-label="Order summary">
              <h2 className="cart-summary__title">Order Summary</h2>
              <div className="cart-summary__row">
                <span>Items</span>
                <span id="sum-items">{itemsLabel}</span>
              </div>
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span id="sum-subtotal">{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span id="sum-shipping">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <p className="cart-summary__note" id="sum-ship-note">{shipNote}</p>
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span id="sum-total">{formatPrice(total)}</span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-full"
                id="cart-checkout"
                style={{ marginTop: '1.25rem' }}
                onClick={(event) => {
                  event.preventDefault();
                  openCheckout();
                }}
              >
                Proceed to Checkout
              </button>
              <PageLink href="/home" className="cart-summary__continue">Continue Shopping</PageLink>
            </aside>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <Footer newArrivalsHref="/home#new-arrivals" />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal auth={Auth} toast={toast} />

      {/* Velora Luxury Checkout Modal */}
      <CheckoutModal
        checkout={checkout}
        onClose={closeCheckout}
        onAddressChange={handleAddressChange}
        onSubmit={handlePlaceOrder}
      />
    </>
  );
}
