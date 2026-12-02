import PageLink from './PageLink.jsx';

/* Site footer of the Accessories page. */
export default function AccessoriesFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div>
            <h3 className="footer-brand-name">VELORA</h3>
            <p className="footer-brand-desc">
              A curation of timeless fashion, fine jewelry, artisanal leather purses & bags, and luxury accessories for Women and Men.
            </p>
          </div>
          {/* Column 2: Shop Categories */}
          <div>
            <h4 className="footer-col-title">Shop Collection</h4>
            <div className="footer-links">
              <PageLink href="/women">Women's Apparel</PageLink>
              <PageLink href="/men">Men's Apparel</PageLink>
              <PageLink href="/accessories#women">Women's Accessories</PageLink>
              <PageLink href="/accessories#men">Men's Accessories</PageLink>
              <PageLink href="/accessories#w-jewelry">Fine Jewelry & Chains</PageLink>
              <PageLink href="/accessories#w-bags">Purses & Handbags</PageLink>
            </div>
          </div>
          {/* Column 3: Quick Links */}
          <div>
            <h4 className="footer-col-title">Company</h4>
            <div className="footer-links">
              <PageLink href="/home">Home</PageLink>
              <a href="#footer">About Us</a>
              <a href="#footer">Sustainability</a>
              <a href="#footer">Careers</a>
              <a href="#footer">Store Locator</a>
            </div>
          </div>
          {/* Column 4: Customer Help */}
          <div>
            <h4 className="footer-col-title">Customer Care</h4>
            <div className="footer-links">
              <a href="#footer">Shipping & Delivery</a>
              <a href="#footer">Returns & Exchanges</a>
              <a href="#footer">Jewelry Care Guide</a>
              <a href="#footer">Warranty & Repair</a>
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
