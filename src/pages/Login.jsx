import { useEffect, useState } from 'react';
import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import AuthFooter from '../components/AuthFooter.jsx';
import EyeIcon from '../components/EyeIcon.jsx';
import PageLink from '../components/PageLink.jsx';
import { Auth, initAuthWatcher } from '../lib/auth.js';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';
import profileCss from '../styles/profile_style.css?url';

// Same Google Fonts request the original login.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

// `display` of a field error: undefined until the form has been checked once.
const errorStyle = (display) => (display ? { display } : undefined);

/*
 * Sign-in page (behaviour of the controller script in login.html).
 */
export default function Login() {
  const ready = usePageHead({
    title: 'Sign In | Velora Fashion',
    description: 'Sign in to your Velora account to access orders, saved items, and personalized fashion recommendations.',
    stylesheets: [FONTS, styleCss, veloraAppCss, profileCss],
    bodyClass: 'auth-page-body',
  });
  usePageEffects(ready);

  // This page loaded js/auth.js, which keeps the profile in step with the session.
  useEffect(() => initAuthWatcher(), []);

  // If already logged in, redirect
  useEffect(() => {
    Auth.redirectIfAuth();
  }, []);

  // Where to go after signing in (?redirect=...), also passed on to the sign-up link
  const [redirect] = useState(() => new URLSearchParams(window.location.search).get('redirect'));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState(null);       // null | true | false
  const [passwordError, setPasswordError] = useState(null);
  const [alert, setAlert] = useState({ hidden: true, text: '' });
  const [success, setSuccess] = useState({ hidden: true, text: '' });
  const [busy, setBusy] = useState(false);

  function showAlert(msg) {
    setAlert({ hidden: false, text: msg });
    setSuccess((s) => ({ ...s, hidden: true }));
  }

  function showSuccess(msg) {
    setSuccess({ hidden: false, text: msg });
    setAlert((a) => ({ ...a, hidden: true }));
  }

  function hideAlerts() {
    setAlert((a) => ({ ...a, hidden: true }));
    setSuccess((s) => ({ ...s, hidden: true }));
  }

  // Handle Login
  async function handleSubmit(event) {
    event.preventDefault();
    hideAlerts();

    const cleanEmail = email.trim();
    setEmailError(!cleanEmail);
    setPasswordError(!password);
    if (!cleanEmail || !password) return;

    setBusy(true);

    try {
      await Auth.signIn({ email: cleanEmail, password });
      showSuccess('Signed in successfully! Redirecting...');
      setTimeout(() => {
        const dest = redirect || '/profile';
        window.location.href = dest;
      }, 600);
    } catch (err) {
      showAlert(err.message || 'Login failed. Please check your credentials.');
      setBusy(false);
    }
  }

  // Forgot Password Modal
  const [forgot, setForgot] = useState({ open: false, email: '', alertHidden: true, alertClass: 'auth-alert', alertText: '', busy: false });

  function openForgot() {
    setForgot((f) => ({ ...f, open: true, email: email.trim(), alertHidden: true }));
  }

  async function handleForgotSubmit(event) {
    event.preventDefault();
    const forgotEmail = forgot.email.trim();
    if (!forgotEmail) return;

    setForgot((f) => ({ ...f, busy: true }));

    try {
      await Auth.resetPassword(forgotEmail);
      setForgot((f) => ({
        ...f,
        alertClass: 'auth-success',
        alertText: 'Password reset instructions have been dispatched to your email address.',
        alertHidden: false,
      }));
    } catch (err) {
      setForgot((f) => ({
        ...f,
        alertClass: 'auth-alert',
        alertText: err.message || 'Unable to send reset instructions.',
        alertHidden: false,
      }));
    } finally {
      setForgot((f) => ({ ...f, busy: false }));
    }
  }

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header aboutHref="/home#testimonials" accountActive />

      {/* Main Auth Page Content */}
      <main className="auth-page-section">
        <div className="auth-card-container">
          {/* Breadcrumbs */}
          <nav className="auth-breadcrumb" aria-label="Breadcrumb">
            <PageLink href="/home">Home</PageLink>
            <span className="breadcrumb-separator">/</span>
            <span aria-current="page">Sign In</span>
          </nav>
          {/* Auth Card */}
          <div className="auth-card">
            <div className="auth-card-header">
              <span className="auth-pre-title">Welcome Back</span>
              <h1 className="auth-card-title">Sign In to Velora</h1>
              <p className="auth-card-subtitle">Access your orders, saved luxury pieces, and curated wardrobe.</p>
            </div>
            {/* Alert Banner */}
            <div id="auth-alert" className="auth-alert" role="alert" hidden={alert.hidden}>
              <span className="auth-alert-icon">⚠️</span>
              {' '}
              <span id="auth-alert-message" className="auth-alert-text">{alert.text}</span>
            </div>
            {/* Success Banner */}
            <div id="auth-success" className="auth-success" role="status" hidden={success.hidden}>
              <span className="auth-alert-icon">✓</span>
              {' '}
              <span id="auth-success-message" className="auth-alert-text">{success.text}</span>
            </div>
            {/* Login Form */}
            <form id="login-form" className="auth-form" noValidate onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">
                  {'Email Address '}
                  <span className="required-star">*</span>
                </label>
                <input
                  type="email"
                  id="login-email"
                  className={`form-input${emailError ? ' is-invalid' : ''}`}
                  placeholder="name@example.com"
                  required
                  autoComplete="email"
                  aria-required="true"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <span
                  className="field-error-msg"
                  id="login-email-err"
                  style={errorStyle(emailError === null ? null : emailError ? 'block' : 'none')}
                >
                  Please enter a valid email address.
                </span>
              </div>
              <div className="form-group">
                <div className="form-label-row">
                  <label className="form-label" htmlFor="login-password">
                    {'Password '}
                    <span className="required-star">*</span>
                  </label>
                  <button type="button" className="btn-text-link" id="btn-forgot-password" onClick={openForgot}>Forgot password?</button>
                </div>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    className={`form-input${passwordError ? ' is-invalid' : ''}`}
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    aria-required="true"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    className={`password-toggle-btn${showPassword ? ' active' : ''}`}
                    id="toggle-login-password"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title="Show password"
                    onClick={() => setShowPassword((shown) => !shown)}
                  >
                    <EyeIcon />
                  </button>
                </div>
                <span
                  className="field-error-msg"
                  id="login-password-err"
                  style={errorStyle(passwordError === null ? null : passwordError ? 'block' : 'none')}
                >
                  Please enter your password.
                </span>
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-auth-submit" id="btn-login-submit" disabled={busy}>
                <span className="btn-text">{busy ? 'Authenticating...' : 'Sign In'}</span>
                <span className="btn-spinner" hidden={!busy}></span>
              </button>
            </form>
            {/* Forgot Password Modal */}
            <div
              id="forgot-modal"
              className={`velora-modal${forgot.open ? ' is-open' : ''}`}
              hidden={!forgot.open}
              role="dialog"
              aria-modal="true"
              aria-labelledby="forgot-modal-title"
            >
              <div className="velora-modal__box auth-modal-box">
                <button
                  type="button"
                  className="velora-modal__close"
                  id="close-forgot-modal"
                  aria-label="Close dialog"
                  onClick={() => setForgot((f) => ({ ...f, open: false }))}
                >
                  ×
                </button>
                <div className="modal-header">
                  <h2 id="forgot-modal-title" className="modal-title">Reset Password</h2>
                  <p className="modal-subtitle">Enter your registered email and we'll send you instructions to reset your password.</p>
                </div>
                <div id="forgot-alert" className={forgot.alertClass} role="alert" hidden={forgot.alertHidden}>
                  <span id="forgot-alert-text">{forgot.alertText}</span>
                </div>
                <form id="forgot-form" className="auth-form" noValidate onSubmit={handleForgotSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="forgot-email">Account Email</label>
                    <input
                      type="email"
                      id="forgot-email"
                      className="form-input"
                      placeholder="name@example.com"
                      required
                      value={forgot.email}
                      onChange={(event) => setForgot((f) => ({ ...f, email: event.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full" id="btn-forgot-submit" disabled={forgot.busy}>
                    <span className="btn-text">{forgot.busy ? 'Sending...' : 'Send Reset Instructions'}</span>
                    <span className="btn-spinner" hidden={!forgot.busy}></span>
                  </button>
                </form>
              </div>
            </div>
            {/* Switch to Sign Up */}
            <div className="auth-card-footer">
              <p>Don't have a Velora account yet?</p>
              <PageLink
                href={redirect ? `/signup?redirect=${encodeURIComponent(redirect)}` : '/signup'}
                className="auth-switch-link"
                id="link-to-signup"
              >
                Create an Account →
              </PageLink>
            </div>
          </div>
        </div>
      </main>

      {/* Site Footer */}
      <AuthFooter />
    </>
  );
}
