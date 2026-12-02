import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import { useShopUI } from '../context/ShopUIContext.jsx';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import AuthFooter from '../components/AuthFooter.jsx';
import PageLink from '../components/PageLink.jsx';
import Avatar from '../components/profile/Avatar.jsx';
import { OrdersList, RecentOrder, BillingHistory } from '../components/profile/OrderCard.jsx';
import AddressCard, { AddressesEmpty } from '../components/profile/AddressCard.jsx';
import ProfileWishlist from '../components/profile/ProfileWishlist.jsx';
import ProfileModals from '../components/profile/ProfileModals.jsx';
import { Auth, initAuthWatcher } from '../lib/auth.js';
import { DB } from '../lib/db.js';
import { Config } from '../lib/config.js';
import { Supabase } from '../lib/supabaseClient.js';
import { Products } from '../lib/products.js';
import { Cart, Wishlist } from '../lib/store.js';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';
import profileCss from '../styles/profile_style.css?url';

// Same Google Fonts request the original profile.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

const TABS = ['overview', 'personal', 'orders', 'past-orders', 'addresses', 'wishlist', 'billing', 'security'];

// `display` of a field error: untouched (no inline style) until it has been checked once.
const errorStyle = (shown) => (shown === null ? undefined : { display: shown ? 'block' : 'none' });

function getInitials(name) {
  if (!name || typeof name !== 'string') return 'V';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

const EMPTY_ADDRESS_FIELDS = {
  recipient_name: '', phone: '', address_line1: '', address_line2: '', city: '', state: '', postal_code: '',
  country: 'United States', is_default: false,
};

/*
 * Account dashboard (behaviour of profile.js): authenticated data retrieval,
 * personal details, address book, order history with reorder / cancel,
 * invoices, saved items and security settings.
 */
export default function Profile() {
  const ready = usePageHead({
    title: 'My Account | Velora Fashion',
    description:
      'Manage your Velora fashion account, view order history, update delivery addresses, and view saved atelier pieces.',
    stylesheets: [FONTS, styleCss, veloraAppCss, profileCss],
    bodyClass: 'profile-page-body',
  });
  usePageEffects(ready);
  const { toast, requestAdd, openPicker } = useShopUI();

  // This page loaded js/auth.js, which keeps the profile in step with the session.
  useEffect(() => initAuthWatcher(), []);

  // ------------------------------------------------------------------ tabs
  const [tab, setTab] = useState('overview');
  const navClass = (id) => `profile-nav-btn${tab === id ? ' active' : ''}`;
  const panelClass = (id) => `profile-panel${tab === id ? ' active' : ''}`;

  function afterTabSwitch(tabId) {
    // Update URL hash without jumping (the router's own history state is kept)
    if (window.history && window.history.replaceState) {
      window.history.replaceState(window.history.state, '', `#${tabId}`);
    }

    // Scroll smoothly to panel top on mobile
    if (window.innerWidth <= 960) {
      const panel = document.getElementById(`panel-${tabId}`);
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function switchTab(tabId) {
    if (!tabId) return;
    flushSync(() => setTab(tabId));
    afterTabSwitch(tabId);
  }

  function openTab(event, tabId) {
    event.preventDefault();
    switchTab(tabId);
  }

  // ------------------------------------------------- user & profile data
  const currentUser = useRef(null);
  const [account, setAccount] = useState(null);   // sidebar + overview
  const [status, setStatus] = useState({ dotClass: 'status-dot', text: 'Connecting...' });
  const [personal, setPersonal] = useState({ fullName: '', email: '', phone: '', created: '', avatarUrl: '' });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [prefs, setPrefs] = useState({ order: true, promo: false });
  const [orders, setOrders] = useState(null);       // null until loaded
  const [addresses, setAddresses] = useState(null);
  const [wishlist, setWishlist] = useState(null);   // { items, synced }

  const cachedOrders = useRef([]);
  const cachedAddresses = useRef([]);

  async function loadOrders() {
    let list;
    try {
      list = await DB.getOrders();
    } catch (e) {
      console.warn('[Velora Profile] Orders fetch error:', e);
      list = [];
    }
    cachedOrders.current = list;
    setOrders(list);
  }

  async function loadAddresses() {
    let list;
    try {
      list = await DB.getAddresses();
    } catch (e) {
      console.warn('[Velora Profile] Addresses fetch error:', e);
      list = [];
    }
    cachedAddresses.current = list;
    setAddresses(list);
  }

  function loadWishlist() {
    setWishlist({ items: Wishlist.items(), synced: false });
  }

  async function loadUserData() {
    const isAuth = await Auth.requireAuth('/profile');
    if (!isAuth) return;

    const user = await Auth.getUser();
    const profile = await DB.getProfile();
    currentUser.current = user;

    const fullName = profile?.full_name || user?.user_metadata?.full_name || 'Valued Client';
    const email = user?.email || '';
    const phone = profile?.phone || user?.user_metadata?.phone || '';
    const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url || '';
    const initials = getInitials(fullName);

    // Sidebar + Overview
    const dateStr = user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '2026';
    setAccount({
      fullName,
      email,
      avatarUrl,
      initials,
      firstName: fullName.split(' ')[0] || 'Client',
      memberSince: `Member since ${dateStr}`,
    });

    // Personal Info Form
    setPersonal({
      fullName,
      email,
      phone,
      created: user?.created_at ? new Date(user.created_at).toLocaleString('en-US') : 'Active',
      avatarUrl,
    });
    setAvatarPreview({ url: avatarUrl, initials });

    // Notification Prefs
    setPrefs({ order: profile?.email_notifications !== false, promo: !!profile?.promo_notifications });

    // Backend status indicator
    if (Supabase?.isLive) setStatus({ dotClass: 'status-dot', text: 'Live Supabase Cloud' });
    else setStatus({ dotClass: 'status-dot is-simulated', text: 'Secure Local Preview Mode' });

    // Load sub-collections
    await Promise.all([loadOrders(), loadAddresses(), loadWishlist()]);
  }

  // Boot: open the tab named in the URL (#orders, #addresses, ...), then load the account
  useEffect(() => {
    if (!ready) return;
    const initialHash = (window.location.hash || '').replace('#', '');
    if (initialHash && TABS.includes(initialHash)) {
      setTab(initialHash);
      window.requestAnimationFrame(() => afterTabSwitch(initialHash)); // once the tab is on screen
    }
    loadUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Once the cart or wishlist changes, the saved-items cards show their saved / in-bag state
  useEffect(() => {
    const onChange = (event) => {
      const store = event.detail && event.detail.store;
      if (!store || store === 'cart' || store === 'wishlist') setWishlist((w) => (w ? { ...w, synced: true } : w));
    };
    document.addEventListener('velora:change', onChange);
    return () => document.removeEventListener('velora:change', onChange);
  }, []);

  const activeOrders = (orders || []).filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled');
  const pastOrders = (orders || []).filter((o) => o.status === 'Delivered' || o.status === 'Cancelled');
  const counts = {
    total: (orders || []).length,
    active: activeOrders.length,
    past: pastOrders.length,
    addresses: (addresses || []).length,
    wishlist: wishlist ? wishlist.items.length : 0,
  };

  // ------------------------------------------------------- personal info
  const [personalUi, setPersonalUi] = useState({ alertHidden: true, alertText: '', successHidden: true, nameError: null, saving: false });

  async function handleSavePersonal(event) {
    event.preventDefault();
    setPersonalUi((u) => ({ ...u, alertHidden: true, successHidden: true }));

    const fullName = personal.fullName.trim();
    const phone = personal.phone.trim();
    const avatarUrl = personal.avatarUrl.trim();

    if (!fullName || fullName.length < 2) {
      setPersonalUi((u) => ({ ...u, nameError: true }));
      return;
    }
    setPersonalUi((u) => ({ ...u, nameError: false, saving: true }));

    try {
      await DB.updateProfile({ full_name: fullName, phone, avatar_url: avatarUrl });
      setPersonalUi((u) => ({ ...u, successHidden: false }));
      // Refresh user view
      await loadUserData();
    } catch (err) {
      setPersonalUi((u) => ({ ...u, alertText: err.message || 'Failed to update personal information.', alertHidden: false }));
    } finally {
      setPersonalUi((u) => ({ ...u, saving: false }));
    }
  }

  // Avatar URL live preview
  function handleAvatarInput(event) {
    const value = event.target.value;
    setPersonal((p) => ({ ...p, avatarUrl: value }));
    setAvatarPreview({ url: value.trim(), initials: getInitials(personal.fullName) });
  }

  // -------------------------------------------------------- address book
  const [address, setAddress] = useState({
    open: false, title: 'Add Delivery Address', id: '', fields: EMPTY_ADDRESS_FIELDS, alertHidden: true, alertText: '',
  });
  const [deleteAddress, setDeleteAddress] = useState({ open: false });
  const pendingDeleteAddressId = useRef(null);
  const addressForm = useRef(null);

  function openAddAddress() {
    if (addressForm.current) addressForm.current.reset(); // also clears the browser's "edited" state of the fields
    setAddress((a) => ({ ...a, open: true, title: 'Add Delivery Address', id: '', fields: EMPTY_ADDRESS_FIELDS, alertHidden: true }));
  }

  function openEditAddress(addrId) {
    const addr = cachedAddresses.current.find((a) => a.id === addrId);
    if (!addr) return;
    setAddress((a) => ({
      ...a,
      open: true,
      title: 'Edit Delivery Address',
      id: addr.id,
      fields: {
        recipient_name: addr.recipient_name,
        phone: addr.phone,
        address_line1: addr.address_line1,
        address_line2: addr.address_line2 || '',
        city: addr.city,
        state: addr.state,
        postal_code: addr.postal_code,
        country: addr.country || 'United States',
        is_default: !!addr.is_default,
      },
      alertHidden: true,
    }));
  }

  const closeAddress = () => setAddress((a) => ({ ...a, open: false }));

  async function handleSaveAddress(event) {
    event.preventDefault();
    setAddress((a) => ({ ...a, alertHidden: true }));

    const f = address.fields;
    const addrId = address.id;
    const recipient_name = f.recipient_name.trim();
    const phone = f.phone.trim();
    const address_line1 = f.address_line1.trim();
    const address_line2 = f.address_line2.trim();
    const city = f.city.trim();
    const state = f.state.trim();
    const postal_code = f.postal_code.trim();
    const country = f.country.trim();
    const is_default = f.is_default;

    if (!recipient_name || !phone || !address_line1 || !city || !state || !postal_code) {
      setAddress((a) => ({ ...a, alertText: 'Please fill out all mandatory fields marked with an asterisk (*).', alertHidden: false }));
      return;
    }

    try {
      const record = { recipient_name, phone, address_line1, address_line2, city, state, postal_code, country, is_default };
      if (addrId) await DB.updateAddress(addrId, record);
      else await DB.addAddress(record);

      setAddress((a) => ({ ...a, open: false }));
      await loadAddresses();
    } catch (err) {
      setAddress((a) => ({ ...a, alertText: err.message || 'Error saving address.', alertHidden: false }));
    }
  }

  function askDeleteAddress(addrId) {
    pendingDeleteAddressId.current = addrId;
    setDeleteAddress({ open: true });
  }

  async function handleConfirmDeleteAddress() {
    if (!pendingDeleteAddressId.current) return;
    try {
      await DB.deleteAddress(pendingDeleteAddressId.current);
      setDeleteAddress({ open: false });
      pendingDeleteAddressId.current = null;
      await loadAddresses();
    } catch (err) {
      alert(err.message || 'Failed to delete address.');
    }
  }

  async function handleSetDefaultAddress(addrId) {
    await DB.setDefaultAddress(addrId);
    await loadAddresses();
  }

  // -------------------------------------------------------------- orders
  const [orderDetails, setOrderDetails] = useState({ open: false, order: null });
  const [invoice, setInvoice] = useState({ open: false, order: null });

  function openOrderDetails(orderId) {
    const order = cachedOrders.current.find((o) => o.id === orderId);
    if (!order) return;
    setOrderDetails({ open: true, order });
  }

  function openInvoice(orderId) {
    const order = cachedOrders.current.find((o) => o.id === orderId);
    if (!order) return;
    setInvoice({ open: true, order });
  }

  function handleOrderDetailsInvoice() {
    if (!orderDetails.order) return;
    setOrderDetails((d) => ({ ...d, open: false }));
    openInvoice(orderDetails.order.id);
  }

  function handleReorder(orderId) {
    const order = cachedOrders.current.find((o) => o.id === orderId);
    if (!order || !order.items || !order.items.length) return;

    let addedCount = 0;
    const unavailable = [];

    order.items.forEach((item) => {
      const liveProduct = Products.get(item.product_id);
      if (liveProduct) {
        Cart.add(liveProduct.id, {
          size: item.size || undefined,
          color: item.color || undefined,
          qty: item.quantity || 1,
        });
        addedCount += 1;
      } else {
        unavailable.push(item.product_name);
      }
    });

    if (addedCount > 0) {
      toast(`Added ${addedCount} item${addedCount === 1 ? '' : 's'} to your bag!`, {
        actionLabel: 'View Bag',
        actionHref: '/cart',
      });
    }

    if (unavailable.length > 0) {
      alert(`The following item(s) are archived or out of stock: ${unavailable.join(', ')}`);
    }
  }

  async function handleCancelOrder(orderId) {
    const order = cachedOrders.current.find((o) => o.id === orderId);
    if (!order) return;

    if (!window.confirm(`Are you sure you wish to cancel order ${order.order_number}?`)) {
      return;
    }

    try {
      await DB.cancelOrder(orderId);
      toast(`Order ${order.order_number} has been cancelled.`);
      await loadOrders();
    } catch (err) {
      alert(err.message || 'Unable to cancel order.');
    }
  }

  const orderActions = { onCancel: handleCancelOrder, onReorder: handleReorder, onDetails: openOrderDetails, onInvoice: openInvoice };

  // ---------------------------------------------------------- saved items
  function handleRemoveWishlist(productId) {
    Wishlist.remove(productId);
    loadWishlist();
  }

  function handleWishlistAddToBag(productId) {
    const prod = Products.get(productId);
    // The shared "Add to Bag" card handler of the original site also ran for
    // this button, before the profile page's own handler below.
    requestAdd(prod);
    if (prod) {
      // If product has sizes or colors, trigger the options picker
      if (prod.sizes.length || prod.colors.length) {
        openPicker(prod, {});
      } else {
        Cart.add(prod.id);
        toast(`Added ${prod.name} to your bag!`, { actionLabel: 'View Bag', actionHref: '/cart' });
      }
    }
  }

  // ------------------------------------------------------------- security
  const changePwForm = useRef(null);
  const [pw, setPw] = useState({ next: '', confirm: '' });
  const [pwUi, setPwUi] = useState({ alertHidden: true, alertText: '', successHidden: true, lengthError: null, matchError: null, busy: false, show: false });

  async function handleChangePassword(event) {
    event.preventDefault();
    setPwUi((u) => ({ ...u, alertHidden: true, successHidden: true }));

    if (pw.next.length < 8) {
      setPwUi((u) => ({ ...u, lengthError: true }));
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwUi((u) => ({ ...u, lengthError: false, matchError: true }));
      return;
    }
    setPwUi((u) => ({ ...u, lengthError: false, matchError: false, busy: true }));

    try {
      await Auth.updatePassword(pw.next);
      setPwUi((u) => ({ ...u, successHidden: false }));
      setPw({ next: '', confirm: '' });
      changePwForm.current.reset(); // also clears the browser's "edited" state of the fields, as the original did
    } catch (err) {
      setPwUi((u) => ({ ...u, alertText: err.message || 'Failed to update password.', alertHidden: false }));
    } finally {
      setPwUi((u) => ({ ...u, busy: false }));
    }
  }

  async function handlePrefChange(key, checked) {
    setPrefs((p) => ({ ...p, [key]: checked }));
    if (key === 'order') await DB.updateProfile({ email_notifications: checked });
    else await DB.updateProfile({ promo_notifications: checked });
  }

  async function handleResendVerification() {
    const email = currentUser.current?.email;
    if (!email) return;
    try {
      await Auth.resetPassword(email);
      alert(`Verification and security instructions sent to ${email}`);
    } catch (err) {
      alert(err.message || 'Could not dispatch verification email.');
    }
  }

  // Supabase Configuration Dialog
  const [config, setConfig] = useState({ open: false, url: '', anon: '' });

  function openConfig() {
    setConfig({
      open: true,
      url: Config.isConfigured() ? Config.SUPABASE_URL : '',
      anon: Config.isConfigured() ? Config.SUPABASE_ANON_KEY : '',
    });
  }

  function handleSaveConfig(event) {
    event.preventDefault();
    const newUrl = config.url.trim();
    const newKey = config.anon.trim();
    if (newUrl && newKey) {
      Config.setCredentials(newUrl, newKey);
      alert('Supabase credentials saved! Connecting to cloud backend.');
      window.location.reload();
    }
  }

  function handleResetConfig() {
    Config.clearCredentials();
    alert('Reset to local secure preview mode.');
    window.location.reload();
  }

  // Delete Account Dialog
  const [deleteAccount, setDeleteAccount] = useState({ open: false, typed: '' });

  function openDeleteAccount() {
    setDeleteAccount({ open: true, typed: '' });
  }

  async function handleConfirmDeleteAccount() {
    try {
      await Auth.signOut();
      alert('Your Velora account has been erased.');
      window.location.href = '/home';
    } catch (e) {
      alert('Failed to delete account.');
    }
  }

  // Logout
  function handleLogout(event) {
    event.preventDefault();
    if (window.confirm('Are you sure you wish to log out from your Velora account?')) {
      Auth.signOut();
    }
  }

  // Close modals on ESC key
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setAddress((a) => ({ ...a, open: false }));
      setDeleteAddress({ open: false });
      setOrderDetails((d) => ({ ...d, open: false }));
      setInvoice((i) => ({ ...i, open: false }));
      setConfig((c) => ({ ...c, open: false }));
      setDeleteAccount((d) => ({ ...d, open: false }));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar text="Complimentary Concierge & Express Shipping On Orders Over $99" />

      {/* Header & Navigation */}
      <Header aboutHref="/home#testimonials" authDefaultLabel="My Account" authId="header-auth-btn" accountActive />

      {/* Profile Main Dashboard */}
      <main className="profile-page-section">
        <div className="container">
          {/* Page Header */}
          <div className="profile-page-header">
            <div>
              <h1 className="profile-page-title">Velora Atelier Account</h1>
              <p className="profile-page-subtitle">Personalised fashion profile, bespoke curation, and order tracking.</p>
            </div>
            <div
              id="backend-status-indicator"
              className="profile-badge-status"
              title={"Authentication & Database Engine Status"}
            >
              <span className={status.dotClass} id="status-dot"></span>
              <span id="backend-status-text">{status.text}</span>
            </div>
          </div>
          {/* Main Profile Grid */}
          <div className="profile-dashboard-grid">
            {/* Left Navigation Sidebar */}
            <aside className="profile-sidebar" aria-label="Account Navigation">
              <div className="profile-user-summary">
                <div className="user-avatar-badge" id="sidebar-avatar">
                  <Avatar value={account ? { url: account.avatarUrl, initials: account.initials } : null} placeholderId="sidebar-avatar-initials" />
                </div>
                <h2 className="user-display-name" id="sidebar-user-name">{account ? account.fullName : 'Loading Account...'}</h2>
                <p className="user-display-email" id="sidebar-user-email">{account ? account.email : 'please wait'}</p>
                <span className="user-member-pill" id="sidebar-member-badge">Atelier Member</span>
              </div>
              <nav>
                <ul className="profile-nav-list">
                  <li>
                    <button type="button" className={navClass('overview')} data-tab="overview" onClick={(event) => openTab(event, 'overview')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <rect x="3" y="3" width="7" height="7"></rect>
                        <rect x="14" y="3" width="7" height="7"></rect>
                        <rect x="14" y="14" width="7" height="7"></rect>
                        <rect x="3" y="14" width="7" height="7"></rect>
                      </svg>
                      <span>Overview</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('personal')} data-tab="personal" onClick={(event) => openTab(event, 'personal')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                      <span>Personal Info</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('orders')} data-tab="orders" onClick={(event) => openTab(event, 'orders')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                      </svg>
                      <span>Current Orders</span>
                      <span className="nav-count-badge" id="badge-active-orders">{counts.active}</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('past-orders')} data-tab="past-orders" onClick={(event) => openTab(event, 'past-orders')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      <span>Past Orders</span>
                      <span className="nav-count-badge" id="badge-past-orders">{counts.past}</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('addresses')} data-tab="addresses" onClick={(event) => openTab(event, 'addresses')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      <span>Address Book</span>
                      <span className="nav-count-badge" id="badge-addresses">{counts.addresses}</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('wishlist')} data-tab="wishlist" onClick={(event) => openTab(event, 'wishlist')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                      <span>Saved Items</span>
                      <span className="nav-count-badge" id="badge-wishlist">{counts.wishlist}</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('billing')} data-tab="billing" onClick={(event) => openTab(event, 'billing')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                        <line x1="1" y1="10" x2="23" y2="10"></line>
                      </svg>
                      <span>Billing & Receipts</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" className={navClass('security')} data-tab="security" onClick={(event) => openTab(event, 'security')}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                      <span>Security & Settings</span>
                    </button>
                  </li>
                  <li className="profile-nav-divider"></li>
                  <li>
                    <button type="button" className="profile-nav-btn btn-logout" id="btn-sidebar-logout" onClick={handleLogout}>
                      <svg
                        className="nav-icon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                      </svg>
                      <span>Log Out</span>
                    </button>
                  </li>
                </ul>
              </nav>
            </aside>
            {/* Right Main Panel Content */}
            <section className="profile-content">
              {/* TAB 1: OVERVIEW */}
              <div className={panelClass('overview')} id="panel-overview" role="tabpanel">
                <div className="overview-welcome-card">
                  <div className="welcome-text">
                    <h2>
                      {'Welcome back, '}
                      <span id="overview-user-firstname">{account ? account.firstName : 'Customer'}</span>
                    </h2>
                    <p>Welcome to your personal Velora space. Manage purchases, curate wishlists, and track orders with ease.</p>
                    <div className="member-meta">
                      <span id="overview-member-since">{account ? account.memberSince : 'Member since 2026'}</span>
                      <span>✦</span>
                      <span id="overview-tier-status">Tier: Velvet Connoisseur</span>
                    </div>
                  </div>
                </div>
                {/* Key Metrics */}
                <div className="overview-metrics-grid">
                  <div className="metric-card">
                    <span className="metric-card__label">Total Orders</span>
                    <span className="metric-card__value" id="stat-total-orders">{counts.total}</span>
                    <a href="#orders" className="metric-card__link" data-tab-link="orders" onClick={(event) => openTab(event, 'orders')}>View all orders →</a>
                  </div>
                  <div className="metric-card">
                    <span className="metric-card__label">Active Orders</span>
                    <span className="metric-card__value" id="stat-active-orders">{counts.active}</span>
                    <a href="#orders" className="metric-card__link" data-tab-link="orders" onClick={(event) => openTab(event, 'orders')}>Track packages →</a>
                  </div>
                  <div className="metric-card">
                    <span className="metric-card__label">Saved Addresses</span>
                    <span className="metric-card__value" id="stat-addresses">{counts.addresses}</span>
                    <a href="#addresses" className="metric-card__link" data-tab-link="addresses" onClick={(event) => openTab(event, 'addresses')}>Manage address book →</a>
                  </div>
                  <div className="metric-card">
                    <span className="metric-card__label">Wishlist</span>
                    <span className="metric-card__value" id="stat-wishlist">{counts.wishlist}</span>
                    <a href="#wishlist" className="metric-card__link" data-tab-link="wishlist" onClick={(event) => openTab(event, 'wishlist')}>View saved items →</a>
                  </div>
                </div>
                {/* Quick Action Cards */}
                <div className="overview-section-header">
                  <h3 className="overview-section-title">Quick Actions</h3>
                </div>
                <div className="overview-quick-links">
                  <div className="quick-action-card" data-tab-link="orders" onClick={(event) => openTab(event, 'orders')}>
                    <div className="quick-action-icon">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                      >
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                      </svg>
                    </div>
                    <div className="quick-action-info">
                      <h4>Track Current Orders</h4>
                      <p>Check dispatch & live courier status</p>
                    </div>
                  </div>
                  <div className="quick-action-card" data-tab-link="personal" onClick={(event) => openTab(event, 'personal')}>
                    <div className="quick-action-icon">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <div className="quick-action-info">
                      <h4>Personal Details</h4>
                      <p>Update phone, email, and preferences</p>
                    </div>
                  </div>
                  <div className="quick-action-card" data-tab-link="addresses" onClick={(event) => openTab(event, 'addresses')}>
                    <div className="quick-action-icon">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div className="quick-action-info">
                      <h4>Delivery Addresses</h4>
                      <p>Add or set your primary shipping destination</p>
                    </div>
                  </div>
                </div>
                {/* Recent Activity / Items Preview */}
                <div className="overview-section-header">
                  <h3 className="overview-section-title">Latest Order Overview</h3>
                  <a href="#orders" className="btn-link" data-tab-link="orders" onClick={(event) => openTab(event, 'orders')}>All Orders →</a>
                </div>
                <div id="overview-recent-order-container">
                  {orders && <RecentOrder order={orders[0] || null} onOpenOrders={(event) => openTab(event, 'orders')} />}
                </div>
              </div>
              {/* TAB 2: PERSONAL INFORMATION */}
              <div className={panelClass('personal')} id="panel-personal" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Personal Information</h2>
                    <p className="panel-subtitle">Manage your personal credentials, contact info, and profile avatar.</p>
                  </div>
                </div>
                <div id="profile-update-alert" className="auth-alert" hidden={personalUi.alertHidden}>
                  <span id="profile-update-alert-text">{personalUi.alertText}</span>
                </div>
                <div id="profile-update-success" className="auth-success" hidden={personalUi.successHidden}>
                  <span id="profile-update-success-text">Profile updated successfully!</span>
                </div>
                <form id="personal-info-form" noValidate onSubmit={handleSavePersonal}>
                  {/* Avatar Selector */}
                  <div className="avatar-selector-row">
                    <div className="avatar-preview-box" id="avatar-preview-box">
                      <Avatar value={avatarPreview} placeholderId="avatar-preview-initials" />
                    </div>
                    <div className="avatar-selector-controls">
                      <label className="form-label" htmlFor="profile-avatar-url">Profile Avatar URL</label>
                      {' '}
                      <input
                        type="url"
                        id="profile-avatar-url"
                        className="form-input"
                        placeholder="https://example.com/avatar.jpg"
                        value={personal.avatarUrl}
                        onChange={handleAvatarInput}
                      />
                      <span className="optional-tag" style={{ display: 'block', marginTop: '0.25rem' }}>Or select a signature atelier monogram style:</span>
                      <div className="avatar-preset-chips">
                        <button
                          type="button"
                          className="avatar-chip active"
                          data-style="dark"
                          title="Signature Noir"
                        >
                          V
                        </button>
                        <button
                          type="button"
                          className="avatar-chip"
                          data-style="gold"
                          title="Imperial Gold"
                          style={{ background: '#b5a48b', color: '#fff' }}
                        >
                          ✦
                        </button>
                        <button
                          type="button"
                          className="avatar-chip"
                          data-style="cream"
                          title="Ivory Minimal"
                          style={{ background: '#f2f0eb', color: '#1a1a1a' }}
                        >
                          ❖
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="profile-form-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="profile-fullname">
                        {'Full Name '}
                        <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        id="profile-fullname"
                        className="form-input"
                        required
                        minLength="2"
                        value={personal.fullName}
                        onChange={(event) => setPersonal((p) => ({ ...p, fullName: event.target.value }))}
                      />
                      <span className="field-error-msg" id="err-fullname" style={errorStyle(personalUi.nameError)}>Full name is required.</span>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="profile-email">Email Address</label>
                      <input
                        type="email"
                        id="profile-email"
                        className="form-input"
                        readOnly
                        disabled
                        value={personal.email}
                        title="Email updates require verification via Security settings"
                      />
                      <span className="optional-tag">Email is securely managed under Security & Settings.</span>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="profile-phone">Phone Number</label>
                      <input
                        type="tel"
                        id="profile-phone"
                        className="form-input"
                        placeholder="+1 (555) 019-2834"
                        value={personal.phone}
                        onChange={(event) => setPersonal((p) => ({ ...p, phone: event.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="profile-created-date">Account Registered</label>
                      <input type="text" id="profile-created-date" className="form-input" readOnly disabled value={personal.created} />
                    </div>
                  </div>
                  <div className="form-actions-row">
                    <button type="button" className="btn btn-secondary" id="btn-cancel-personal">Cancel Changes</button>
                    <button type="submit" className="btn btn-primary" id="btn-save-personal" disabled={personalUi.saving}>
                      <span className="btn-text">{personalUi.saving ? 'Saving...' : 'Save Personal Details'}</span>
                      <span className="btn-spinner" hidden={!personalUi.saving}></span>
                    </button>
                  </div>
                </form>
              </div>
              {/* TAB 3: CURRENT ORDERS */}
              <div className={panelClass('orders')} id="panel-orders" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Active & Current Orders</h2>
                    <p className="panel-subtitle">Orders in fulfillment, processing, and transit.</p>
                  </div>
                </div>
                {/* Injected by profile.js */}
                <div id="current-orders-container" className="orders-list">
                  {orders === null ? (
                    // placeholder written in the original markup, shown until the orders have loaded
                    <div className="panel-empty-state">
                      <svg className="empty-state-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                      </svg>
                      <h3 className="empty-state-title">No Active Orders</h3>
                      <p className="empty-state-text">You have no orders currently in transit or fulfillment.</p>
                      <PageLink href="/home" className="btn btn-primary">Discover New Season Arrivals</PageLink>
                    </div>
                  ) : (
                    <OrdersList orders={activeOrders} active {...orderActions} />
                  )}
                </div>
              </div>
              {/* TAB 4: PAST ORDERS */}
              <div className={panelClass('past-orders')} id="panel-past-orders" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Past Order Archive</h2>
                    <p className="panel-subtitle">Delivered and completed purchases with instant reorder functionality.</p>
                  </div>
                </div>
                <div id="past-orders-container" className="orders-list">
                  {orders && <OrdersList orders={pastOrders} active={false} {...orderActions} />}
                </div>
              </div>
              {/* TAB 5: ADDRESS BOOK */}
              <div className={panelClass('addresses')} id="panel-addresses" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Address Book</h2>
                    <p className="panel-subtitle">Manage delivery destinations for seamless checkout.</p>
                  </div>
                  <button type="button" className="btn btn-primary" id="btn-add-address" onClick={openAddAddress}>+ Add New Address</button>
                </div>
                <div id="address-grid-container" className="address-grid">
                  {addresses && addresses.length === 0 && <AddressesEmpty onAdd={openAddAddress} />}
                  {addresses && addresses.map((addr) => (
                    <AddressCard
                      key={addr.id}
                      addr={addr}
                      onEdit={openEditAddress}
                      onDelete={askDeleteAddress}
                      onSetDefault={handleSetDefaultAddress}
                    />
                  ))}
                </div>
              </div>
              {/* TAB 6: WISHLIST */}
              <div className={panelClass('wishlist')} id="panel-wishlist" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Saved Atelier Items</h2>
                    <p className="panel-subtitle">Pieces you've bookmarked across our collections.</p>
                  </div>
                  <PageLink href="/wishlist" className="btn btn-secondary">Open Full Wishlist Page →</PageLink>
                </div>
                <div
                  id="profile-wishlist-grid"
                  className="product-grid"
                  style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
                >
                  {wishlist && (
                    <ProfileWishlist
                      items={wishlist.items}
                      synced={wishlist.synced}
                      onRemove={handleRemoveWishlist}
                      onAddToBag={handleWishlistAddToBag}
                    />
                  )}
                </div>
              </div>
              {/* TAB 7: BILLING & RECEIPTS */}
              <div className={panelClass('billing')} id="panel-billing" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Billing & Receipts</h2>
                    <p className="panel-subtitle">Review official transaction references and download itemized invoices.</p>
                  </div>
                </div>
                <div className="settings-section-card">
                  <h3 className="settings-card-title">Payment Security Notice</h3>
                  <p className="settings-card-subtitle" style={{ marginBottom: '0' }}>
                    Velora employs bank-grade, PCI-DSS compliant encryption. We never store complete credit or debit card numbers on our servers.
                  </p>
                </div>
                <div className="overview-section-header">
                  <h3 className="overview-section-title">Transaction History</h3>
                </div>
                <div id="billing-history-container">
                  {orders && <BillingHistory orders={orders} onInvoice={openInvoice} />}
                </div>
              </div>
              {/* TAB 8: SECURITY & SETTINGS */}
              <div className={panelClass('security')} id="panel-security" role="tabpanel">
                <div className="panel-header">
                  <div>
                    <h2 className="panel-title">Security & Account Settings</h2>
                    <p className="panel-subtitle">Manage authentication credentials, notifications, and account integrity.</p>
                  </div>
                </div>
                {/* Email Verification */}
                <div className="settings-section-card">
                  <h3 className="settings-card-title">Email Verification</h3>
                  <p className="settings-card-subtitle">Verify your email address to receive order updates and security alerts.</p>
                  <div className="verification-status-banner">
                    <div>
                      <strong>Status:</strong>
                      {' '}
                      <span
                        id="security-verification-badge"
                        style={{ marginLeft: '0.5rem', color: '#188038', fontWeight: '600' }}
                      >
                        Verified Account
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      id="btn-resend-verification"
                      onClick={handleResendVerification}
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}
                    >
                      Resend Verification Link
                    </button>
                  </div>
                </div>
                {/* Change Password */}
                <div className="settings-section-card">
                  <h3 className="settings-card-title">Change Password</h3>
                  <p className="settings-card-subtitle">Update your password to keep your account safe.</p>
                  <div id="change-pw-alert" className="auth-alert" hidden={pwUi.alertHidden}>
                    <span id="change-pw-alert-text">{pwUi.alertText}</span>
                  </div>
                  <div id="change-pw-success" className="auth-success" hidden={pwUi.successHidden}>Password updated successfully!</div>
                  <form
                    id="change-password-form"
                    ref={changePwForm}
                    className="auth-form"
                    style={{ maxWidth: '440px' }}
                    noValidate
                    onSubmit={handleChangePassword}
                  >
                    <div className="form-group">
                      <label className="form-label" htmlFor="new-pw-input">New Password</label>
                      <div className="password-input-wrapper">
                        <input
                          type={pwUi.show ? 'text' : 'password'}
                          id="new-pw-input"
                          className="form-input"
                          placeholder="At least 8 characters"
                          required
                          minLength="8"
                          value={pw.next}
                          onChange={(event) => setPw((v) => ({ ...v, next: event.target.value }))}
                        />
                        <button
                          type="button"
                          className={`password-toggle-btn${pwUi.show ? ' active' : ''}`}
                          id="toggle-change-pw"
                          aria-label="Show password"
                          onClick={() => setPwUi((u) => ({ ...u, show: !u.show }))}
                        >
                          <svg
                            className="eye-icon"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        </button>
                      </div>
                      <span className="field-error-msg" id="err-change-pw" style={errorStyle(pwUi.lengthError)}>Please enter at least 8 characters.</span>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="confirm-new-pw-input">Confirm New Password</label>
                      <input
                        type="password"
                        id="confirm-new-pw-input"
                        className="form-input"
                        placeholder="Repeat new password"
                        required
                        value={pw.confirm}
                        onChange={(event) => setPw((v) => ({ ...v, confirm: event.target.value }))}
                      />
                      <span className="field-error-msg" id="err-change-pw-match" style={errorStyle(pwUi.matchError)}>Passwords do not match.</span>
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="btn-submit-change-pw"
                      style={{ alignSelf: 'flex-start' }}
                      disabled={pwUi.busy}
                    >
                      <span className="btn-text">{pwUi.busy ? 'Updating...' : 'Update Password'}</span>
                      <span className="btn-spinner" hidden={!pwUi.busy}></span>
                    </button>
                  </form>
                </div>
                {/* Notification Preferences */}
                <div className="settings-section-card">
                  <h3 className="settings-card-title">Notification Preferences</h3>
                  <p className="settings-card-subtitle">Select which communications you wish to receive from Velora.</p>
                  <div className="notification-toggle-list">
                    <div className="toggle-item">
                      <div className="toggle-info">
                        <h4>Order & Delivery Dispatches</h4>
                        <p>Real-time updates regarding tracking, courier progress, and delivery confirmation.</p>
                      </div>
                      <input
                        type="checkbox"
                        id="pref-order-notify"
                        className="custom-checkbox"
                        checked={prefs.order}
                        onChange={(event) => handlePrefChange('order', event.target.checked)}
                      />
                    </div>
                    <div className="toggle-item">
                      <div className="toggle-info">
                        <h4>Private Seasonal Previews & VIP Sales</h4>
                        <p>Curated early access to new collections and private archival sales.</p>
                      </div>
                      <input
                        type="checkbox"
                        id="pref-promo-notify"
                        className="custom-checkbox"
                        checked={prefs.promo}
                        onChange={(event) => handlePrefChange('promo', event.target.checked)}
                      />
                    </div>
                  </div>
                </div>
                {/* Supabase Cloud Credentials Modal Trigger */}
                <div className="settings-section-card">
                  <h3 className="settings-card-title">Supabase Cloud Configuration</h3>
                  <p className="settings-card-subtitle">Connect your live Supabase project URL and anon public key anytime.</p>
                  <button type="button" className="btn btn-secondary" id="btn-open-supabase-config" onClick={openConfig}>Configure Supabase Project →</button>
                </div>
                {/* Danger Zone */}
                <div className="settings-section-card danger-zone">
                  <h3 className="settings-card-title">Delete Account</h3>
                  <p className="settings-card-subtitle">Permanently delete your Velora account and erase personal stored data.</p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    id="btn-trigger-delete-account"
                    onClick={openDeleteAccount}
                    style={{ color: '#c5221f', borderColor: '#f4c7c3' }}
                  >
                    Delete My Account
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <ProfileModals
        address={address}
        addressFormRef={addressForm}
        onAddressField={(key, value) => setAddress((a) => ({ ...a, fields: { ...a.fields, [key]: value } }))}
        onSaveAddress={handleSaveAddress}
        onCloseAddress={closeAddress}
        deleteAddress={deleteAddress}
        onConfirmDeleteAddress={handleConfirmDeleteAddress}
        onCloseDeleteAddress={() => setDeleteAddress({ open: false })}
        orderDetails={orderDetails}
        onCloseOrderDetails={() => setOrderDetails((d) => ({ ...d, open: false }))}
        onOrderDetailsInvoice={handleOrderDetailsInvoice}
        invoice={invoice}
        onCloseInvoice={() => setInvoice((i) => ({ ...i, open: false }))}
        config={config}
        onConfigField={(key, value) => setConfig((c) => ({ ...c, [key]: value }))}
        onSaveConfig={handleSaveConfig}
        onResetConfig={handleResetConfig}
        onCloseConfig={() => setConfig((c) => ({ ...c, open: false }))}
        deleteAccount={deleteAccount}
        onDeleteAccountTyped={(value) => setDeleteAccount((d) => ({ ...d, typed: value }))}
        onConfirmDeleteAccount={handleConfirmDeleteAccount}
        onCloseDeleteAccount={() => setDeleteAccount((d) => ({ ...d, open: false }))}
      />

      {/* Footer */}
      <AuthFooter />
    </>
  );
}
