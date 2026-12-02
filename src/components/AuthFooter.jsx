/* Compact footer of the sign-in, sign-up, password-reset and profile pages. */
export default function AuthFooter({ showPayments = true }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bottom">
          <div>© 2026 Velora Fashion Store. All Rights Reserved.</div>
          {showPayments && (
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
          )}
        </div>
      </div>
    </footer>
  );
}
