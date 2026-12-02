import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/*
 * Login / Sign Up modal (pure-CSS :target modal with radio-button tabs), with
 * the form handling of js/header.js wireAuthModal().
 *
 * `auth` is the auth service of the page. The original pages only wired a
 * service into this modal where js/auth.js was loaded; without one the forms
 * validate their fields and do nothing further, exactly as before.
 * `toast` is the page's toast function, where the page has one.
 * `method` / `fieldNames` / `boxClassName` reproduce the small markup
 * differences between pages.
 */
export default function AuthModal({ auth, toast, method = 'get', fieldNames = false, boxClassName = 'modal-box' }) {
  // Some pages' modal markup also carried name/autocomplete attributes on its fields.
  const extra = (name, autoComplete, more = {}) => (fieldNames ? { name, autoComplete, ...more } : {});
  const loginEmail = useRef(null);
  const loginPassword = useRef(null);
  const signupName = useRef(null);
  const signupEmail = useRef(null);
  const signupPassword = useRef(null);
  const [loginBusy, setLoginBusy] = useState(false);
  const [signupBusy, setSignupBusy] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    const email = loginEmail.current.value.trim();
    const password = loginPassword.current.value;

    if (!email || !password) {
      alert('Please enter both email and password.');
      return;
    }

    // applied immediately, as the original script disabled the button on the spot
    flushSync(() => setLoginBusy(true));
    try {
      if (auth) {
        await auth.signIn({ email, password });
        window.location.hash = ''; // close modal
        if (toast) toast('Signed in successfully!', { actionLabel: 'View Account', actionHref: '/profile' });
      }
    } catch (err) {
      alert(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleSignup(event) {
    event.preventDefault();
    const fullName = signupName.current.value.trim();
    const email = signupEmail.current.value.trim();
    const password = signupPassword.current.value;

    if (!fullName || !email || !password) {
      alert('Please fill in all registration fields.');
      return;
    }

    flushSync(() => setSignupBusy(true));
    try {
      if (auth) {
        const res = await auth.signUp({ fullName, email, password });
        window.location.hash = ''; // close modal
        if (res.needsEmailConfirmation) {
          alert('Account created! Please check your email to confirm registration.');
        } else if (toast) {
          toast('Welcome to Velora! Your account has been created.', { actionLabel: 'View Account', actionHref: '/profile' });
        }
      }
    } catch (err) {
      alert(err.message || 'Sign up failed.');
    } finally {
      setSignupBusy(false);
    }
  }

  return (
    <div id="login-modal" className="modal-overlay">
      <div className={boxClassName}>
        <a href="#" className="modal-close" aria-label="Close Modal">×</a>
        <div className="modal-header">
          <h3 className="modal-title">Velora Account</h3>
          <p className="modal-subtitle">Login or create a new account to continue</p>
        </div>
        {/* Pure CSS Tabs using hidden radio buttons */}
        <div className="auth-tabs">
          <input type="radio" id="tab-login" name="auth-tab" defaultChecked />
          <label htmlFor="tab-login" className="tab-label">Login</label>
          {' '}
          <input type="radio" id="tab-signup" name="auth-tab" />
          <label htmlFor="tab-signup" className="tab-label">Sign Up</label>
          {/* Login Form */}
          <div className="tab-content content-login">
            <form className="auth-form" action="#" method={method} data-velora-bound="1" onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">Email Address</label>
                <input
                  ref={loginEmail}
                  type="email"
                  id="login-email"
                  {...extra('email', 'email')}
                  className="form-input"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="login-password">Password</label>
                <input
                  ref={loginPassword}
                  type="password"
                  id="login-password"
                  {...extra('password', 'current-password')}
                  className="form-input"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={loginBusy}>
                {loginBusy ? 'Authenticating...' : 'Login to Account'}
              </button>
            </form>
          </div>
          {/* Sign Up Form */}
          <div className="tab-content content-signup">
            <form className="auth-form" action="#" method={method} data-velora-bound="1" onSubmit={handleSignup}>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-name">Full Name</label>
                <input
                  ref={signupName}
                  type="text"
                  id="signup-name"
                  {...extra('fullname', 'name')}
                  className="form-input"
                  placeholder="Jane Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-email">Email Address</label>
                <input
                  ref={signupEmail}
                  type="email"
                  id="signup-email"
                  {...extra('email', 'email')}
                  className="form-input"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-password">Create Password</label>
                <input
                  ref={signupPassword}
                  type="password"
                  id="signup-password"
                  {...extra('password', 'new-password', { minLength: 8 })}
                  className="form-input"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="btn btn-accent btn-full" disabled={signupBusy}>
                {signupBusy ? 'Creating Account...' : 'Create Velora Account'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
