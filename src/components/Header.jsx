import { useRef } from 'react';
import PageLink from './PageLink.jsx';
import useStore from '../hooks/useStore.js';
import { Cart, Wishlist, Profile } from '../lib/store.js';

const NAV_LINKS = [
  { key: 'home', href: '/home', label: 'Home' },
  { key: 'men', href: '/men', label: 'Men' },
  { key: 'women', href: '/women', label: 'Women' },
  { key: 'accessories', href: '/accessories', label: 'Accessories' },
  { key: 'footwear', href: '/footwear', label: 'Footwear' },
  { key: 'sale', href: '/sale', label: 'Sale', className: 'sale' },
];

function badgeText(count) {
  return count > 99 ? '99+' : String(count);
}

function itemsLabel(count) {
  return `${count} item${count === 1 ? '' : 's'}`;
}

/*
 * Shared site header (markup from the original pages + behaviour of js/header.js):
 *   - cart badge shows the number of units in the cart
 *   - wishlist badge shows the number of saved items
 *   - the auth button greets a logged-in user by first name and links to the
 *     profile page, otherwise it links to the login page
 *
 * Props: `active` = key of the highlighted nav link, `aboutHref` = target of
 * the "About" link on this page, `menuButtonFirst` = hamburger before the logo,
 * `searchLabel` = accessible label of the search icon on this page,
 * `authDefaultLabel` / `authId` = signed-out text and id of the auth button
 * (the Profile page's markup differs), `accountActive` = account icon is
 * highlighted (auth and profile pages).
 */
export default function Header({
  active,
  aboutHref = '#testimonials',
  menuButtonFirst = false,
  searchLabel = 'Search',
  authDefaultLabel = 'Login / Sign Up',
  authId,
  accountActive = false,
}) {
  useStore();

  const cartCount = Math.max(0, Number(Cart.count()) || 0);
  const wishCount = Math.max(0, Number(Wishlist.count()) || 0);
  const loggedIn = Profile.isLoggedIn();

  let authLabel = authDefaultLabel;
  if (loggedIn) {
    const p = Profile.get();
    authLabel = `Hi, ${(p.name || p.email).split(/[\s@]/)[0] || 'Member'}`;
  }

  // header.js looked the account icon up by its "User Account" label; once the
  // label had become "My Profile" it was no longer found, so from then on the
  // icon kept pointing at the profile page until the next page load.
  const accountIsProfile = useRef(false);
  if (loggedIn) accountIsProfile.current = true;
  const accountLoggedIn = accountIsProfile.current;

  // Pure CSS hamburger toggle button (the Men page places it before the logo)
  const menuButton = (
    <label htmlFor="mobile-menu-toggle" className="hamburger-btn" aria-label="Toggle Menu">
      <span className="bar"></span>
      <span className="bar"></span>
      <span className="bar"></span>
    </label>
  );

  return (
    <header className="site-header">
      <input type="checkbox" id="mobile-menu-toggle" className="menu-toggle-input" aria-hidden="true" />
      <div className="container header-container">
        {menuButtonFirst && menuButton}
        {/* Brand Logo */}
        <PageLink href="/home" className="brand-logo">
          <span className="brand-name">Velora</span>
          <span className="brand-tagline">LIVE YOUR STYLE</span>
        </PageLink>
        {!menuButtonFirst && menuButton}
        {/* Navigation Bar */}
        <nav className="main-nav">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <PageLink
                  href={link.href}
                  className={['nav-link', link.className, active === link.key ? 'active' : ''].filter(Boolean).join(' ')}
                >
                  {link.label}
                </PageLink>
              </li>
            ))}
            <li>
              {aboutHref.startsWith('#') ? (
                <a href={aboutHref} className="nav-link">About</a>
              ) : (
                <PageLink href={aboutHref} className="nav-link">About</PageLink>
              )}
            </li>
          </ul>
        </nav>
        {/* Action Icons (Pure CSS SVGs) */}
        <div className="header-actions">
          <PageLink
            href={loggedIn ? '/profile' : '/login'}
            className={`btn-auth${loggedIn ? ' is-logged-in' : ''}`}
            id={authId}
            data-default-label={authDefaultLabel}
          >
            {authLabel}
          </PageLink>
          <PageLink href="/search" className="icon-btn" aria-label={searchLabel}>
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </PageLink>
          <PageLink href="/wishlist" className="icon-btn" aria-label={`Wishlist, ${itemsLabel(wishCount)}`}>
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span className={`cart-badge wishlist-badge${wishCount === 0 ? ' is-empty' : ''}`} data-count={wishCount}>
              {badgeText(wishCount)}
            </span>
          </PageLink>
          <PageLink href="/cart" className="icon-btn" aria-label={`Shopping Cart, ${itemsLabel(cartCount)}`}>
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span className={`cart-badge${cartCount === 0 ? ' is-empty' : ''}`} data-count={cartCount}>
              {badgeText(cartCount)}
            </span>
          </PageLink>
          <PageLink
            href={accountLoggedIn ? '/profile' : '/login'}
            className={`icon-btn${accountActive ? ' active' : ''}`}
            aria-label={accountLoggedIn ? 'My Profile' : 'User Account'}
          >
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </PageLink>
        </div>
      </div>
    </header>
  );
}
