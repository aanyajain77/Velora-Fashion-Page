import PageLink from './PageLink.jsx';

const defaultShopLinks = (newArrivalsHref) => [
  { href: '/men', label: "Men's Collection" },
  { href: '/women', label: "Women's Collection" },
  { href: '/accessories', label: 'Accessories' },
  { href: '/footwear', label: 'Footwear' },
  { href: newArrivalsHref, label: 'New Arrivals' },
  { href: '/sale', label: 'Sale & Discounts' },
];

/*
 * Site footer of the Home, Men, Women, Search, Wishlist and Cart pages. The
 * defaults are the Home page's content; the other pages pass their own
 * wording and shop links (`newArrivalsHref` is where "New Arrivals" points
 * when the page is not Home).
 */
export default function Footer({
  id,
  about = 'Your destination for the latest fashion trends. Stay stylish, stay you with effortless premium apparel.',
  shopTitle = 'Shop',
  newArrivalsHref = '#new-arrivals',
  shopLinks = defaultShopLinks(newArrivalsHref),
  showYouTube = true,
  blogLabel = 'Fashion Blog',
  email = 'support@velorafashion.com',
}) {
  return (
    <footer className="site-footer" id={id}>
      <div className="container">
        <div className="footer-top">
          {/* Column 1: Brand Info */}
          <div className="footer-about">
            <div className="brand-name">Velora</div>
            <p>{about}</p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg fill="currentColor" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg fill="currentColor" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"></path>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Pinterest">
                <svg fill="currentColor" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.225.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"></path>
                </svg>
              </a>
              {showYouTube && (
              <a href="#" className="social-icon" aria-label="YouTube">
                  <svg fill="currentColor" width="16" height="16" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                  </svg>
                </a>
            )}
            </div>
          </div>
          {/* Column 2: Shop Links */}
          <div>
            <h4 className="footer-col-title">{shopTitle}</h4>
            <div className="footer-links">
              {shopLinks.map((link) =>
                link.href.startsWith('#') ? (
                  <a key={link.label} href={link.href}>{link.label}</a>
                ) : (
                  <PageLink key={link.label} href={link.href}>{link.label}</PageLink>
                )
              )}
            </div>
          </div>
          {/* Column 3: Company */}
          <div>
            <h4 className="footer-col-title">Company</h4>
            <div className="footer-links">
              <a href="#">About Us</a>
              <a href="#">Our Stores</a>
              <a href="#">Careers</a>
              <a href="#">{blogLabel}</a>
              <a href="#">Sustainability</a>
            </div>
          </div>
          {/* Column 4: Help */}
          <div>
            <h4 className="footer-col-title">Help</h4>
            <div className="footer-links">
              <a href="#">FAQs</a>
              <a href="#">Shipping & Delivery</a>
              <a href="#">Returns & Exchanges</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
          {/* Column 5: Contact Us */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">Contact Us</h4>
            <div className="contact-info-list">
              <div className="contact-item">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>+1 (800) 555-8356</span>
              </div>
              <div className="contact-item">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>{email}</span>
              </div>
              <div className="contact-item">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>740 Fifth Avenue, New York, NY 10019</span>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>© 2026 Velora Fashion Store. All Rights Reserved.</div>
          <div>
            <span>Accepted Payments:</span>
            {' '}
            <span className="payment-badge">VISA</span>
            {' '}
            <span className="payment-badge">MASTERCARD</span>
            {' '}
            <span className="payment-badge">PAYPAL</span>
            {' '}
            <span className="payment-badge">AMEX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
