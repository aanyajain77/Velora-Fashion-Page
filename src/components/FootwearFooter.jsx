import PageLink from './PageLink.jsx';

/* Site footer of the Footwear page. */
export default function FootwearFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-brand">
            <PageLink href="/home" className="brand-logo">
              <span className="brand-name">Velora</span>
              <span className="brand-tagline">LIVE YOUR STYLE</span>
            </PageLink>
            <p className="footer-desc">
              Velora is a modern luxury fashion house celebrating timeless elegance, master craftsmanship, and contemporary style for both men and women worldwide.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg fill="currentColor" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Pinterest">
                <svg fill="currentColor" width="16" height="16" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.62 0 12.017 0z"></path>
                </svg>
              </a>
            </div>
          </div>
          {/* Column 2: Shop Links */}
          <div>
            <h4 className="footer-col-title">Shop Footwear</h4>
            <div className="footer-links">
              <a href="#w-heels">Women's Heels & Pumps</a>
              <a href="#w-sneakers">Women's Luxury Sneakers</a>
              <a href="#w-boots">Women's Boots & Mules</a>
              <a href="#m-oxfords">Men's Italian Oxfords</a>
              <a href="#m-loafers">Men's Suede Loafers</a>
              <a href="#m-boots">Men's Chelsea Boots</a>
            </div>
          </div>
          {/* Column 3: Collections */}
          <div>
            <h4 className="footer-col-title">Collections</h4>
            <div className="footer-links">
              <PageLink href="/men">Men's Apparel</PageLink>
              <PageLink href="/women">Women's Apparel</PageLink>
              <PageLink href="/accessories">Accessories</PageLink>
              <PageLink href="/footwear">Footwear</PageLink>
              <PageLink href="/home">New Arrivals</PageLink>
            </div>
          </div>
          {/* Column 4: Customer Care */}
          <div>
            <h4 className="footer-col-title">Customer Care</h4>
            <div className="footer-links">
              <a href="#footer">Shipping & Delivery</a>
              <a href="#footer">Returns & Exchanges</a>
              <a href="#footer">Footwear Sizing Guide</a>
              <a href="#footer">Shoe Care & Leather Guide</a>
              <a href="#footer">Privacy Policy</a>
            </div>
          </div>
          {/* Column 5: Contact */}
          <div>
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
                <span>support@velorafashion.com</span>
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
