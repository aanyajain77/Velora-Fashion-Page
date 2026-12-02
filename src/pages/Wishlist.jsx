import { useEffect, useState } from 'react';
import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import { useStoreTick } from '../hooks/useStore.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AuthModal from '../components/AuthModal.jsx';
import PageLink from '../components/PageLink.jsx';
import WishlistCard from '../components/WishlistCard.jsx';
import { Wishlist as WishlistStore } from '../lib/store.js';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original wishlist.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

/*
 * Wishlist page (behaviour of js/wishlist-page.js): saved products as cards,
 * rebuilt whenever the wishlist or the cart changes (this tab or another).
 */
export default function Wishlist() {
  const ready = usePageHead({
    title: 'Wishlist | Velora',
    stylesheets: [FONTS, styleCss, veloraAppCss],
  });
  usePageEffects(ready);
  const tick = useStoreTick(['wishlist', 'cart']);

  // As in the original, the page first appears as written in the markup
  // (empty state, "0 items") and the saved products are filled in right after.
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (ready) setStarted(true);
  }, [ready]);

  const items = started ? WishlistStore.items() : [];

  useEffect(() => {
    if (started) document.title = items.length ? `Wishlist (${items.length}) | Velora` : 'Wishlist | Velora';
  });

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header aboutHref="/home#testimonials" />

      {/* Wishlist */}
      <main className="cart-section wishlist-section">
        <div className="container">
          <div className="cart-header">
            <h1 className="section-title">Your Wishlist</h1>
            <span className="cart-count-label" id="wishlist-count-label">
              {items.length === 1 ? '1 item' : `${items.length} items`}
            </span>
          </div>
          {/* Empty state */}
          <div className="cart-empty" id="wishlist-empty" hidden={items.length > 0}>
            <svg
              className="cart-empty__icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <h2 className="cart-empty__title">Your wishlist is empty</h2>
            <p className="cart-empty__text">Tap the heart on any product to save it here for later.</p>
            <PageLink href="/home" className="btn btn-primary">Continue Shopping</PageLink>
          </div>
          {/* Saved products */}
          <div className="product-grid wishlist-grid" id="wishlist-grid" hidden={items.length === 0} aria-label="Saved products">
            {items.map((product) => <WishlistCard key={`${tick}:${product.id}`} product={product} />)}
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <Footer newArrivalsHref="/home#new-arrivals" />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal />
    </>
  );
}
