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

// Same Google Fonts request the original signup.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

// `display` of a field error: untouched (no inline style) until it has been checked once.
const errorStyle = (shown) => (shown === null ? undefined : { display: shown ? 'block' : 'none' });

/*
 * Sign-up page (behaviour of the controller script in signup.html).
 */
export default function Signup() {
  const ready = usePageHead({
    title: 'Create Account | Velora Fashion',
    description:
      'Create your Velora account to enjoy complimentary shipping, exclusive luxury previews, and a curated fashion experience.',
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

  // Where to go after signing up (?redirect=...), also passed on to the sign-in link
  const [redirect] = useState(() => new URLSearchParams(window.location.search).get('redirect'));

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // null = not checked yet, true = error shown, false = error hidden
  const [errors, setErrors] = useState({ name: null, email: null, password: null, confirm: null, terms: null });
  const [invalid, setInvalid] = useState({ name: false, email: false, password: false, confirm: false });
  const [emailErrorText, setEmailErrorText] = useState('Please enter a valid email address.');
  const [strength, setStrength] = useState(null); // result of the live password strength meter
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

  // Live Password Strength Meter
  function handlePasswordInput(event) {
    const pw = event.target.value;
    setPassword(pw);
    const result = Auth.evaluatePasswordStrength(pw);
    setStrength({
      percent: result.percent,
      color: result.color,
      label: pw ? result.label : 'None',
      hint: result.tips.length > 0 ? 'Needed: ' + result.tips.join(', ') : 'Excellent! Meets all luxury security standards.',
    });
    // Live check confirm match if confirm has text
    if (confirmPassword) setErrors((e) => ({ ...e, confirm: confirmPassword !== pw }));
  }

  function handleConfirmInput(event) {
    const value = event.target.value;
    setConfirmPassword(value);
    setErrors((e) => ({ ...e, confirm: value !== password }));
  }

  // Handle Sign Up Submission
  async function handleSubmit(event) {
    event.preventDefault();
    setAlert((a) => ({ ...a, hidden: true }));
    setSuccess((s) => ({ ...s, hidden: true }));

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    const nameBad = !cleanName || cleanName.length < 2;
    const emailErr = Auth.validateEmail(cleanEmail);
    const passwordBad = password.length < 8;
    const confirmBad = password !== confirmPassword;
    const termsBad = !termsAccepted;

    if (emailErr) setEmailErrorText(emailErr);
    setInvalid({ name: nameBad, email: !!emailErr, password: passwordBad, confirm: confirmBad });
    setErrors({ name: nameBad, email: !!emailErr, password: passwordBad, confirm: confirmBad, terms: termsBad });

    if (nameBad || emailErr || passwordBad || confirmBad || termsBad) return;

    setBusy(true);

    try {
      const result = await Auth.signUp({
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        password,
      });

      if (result.needsEmailConfirmation) {
        showSuccess('Account created! A confirmation email has been sent to ' + cleanEmail + '. Please check your inbox to activate your account.');
        setBusy(false);
      } else {
        showSuccess('Welcome to Velora! Your account has been created. Redirecting...');
        setTimeout(() => {
          const dest = redirect || '/profile';
          window.location.href = dest;
        }, 800);
      }
    } catch (err) {
      showAlert(err.message || 'Registration failed. Please check your details and try again.');
      setBusy(false);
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
            <span aria-current="page">Sign Up</span>
          </nav>
          {/* Auth Card */}
          <div className="auth-card">
            <div className="auth-card-header">
              <span className="auth-pre-title">Join the Atelier</span>
              <h1 className="auth-card-title">Create Velora Account</h1>
              <p className="auth-card-subtitle">Unlock customized recommendations, expedited checkout, and seamless order tracking.</p>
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
            {/* Sign Up Form */}
            <form id="signup-form" className="auth-form" noValidate onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-name">
                  {'Full Name '}
                  <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  id="signup-name"
                  className={`form-input${invalid.name ? ' is-invalid' : ''}`}
                  placeholder="e.g. Eleanor Vance"
                  required
                  autoComplete="name"
                  minLength="2"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
                <span className="field-error-msg" id="signup-name-err" style={errorStyle(errors.name)}>Please enter your full name.</span>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-email">
                  {'Email Address '}
                  <span className="required-star">*</span>
                </label>
                <input
                  type="email"
                  id="signup-email"
                  className={`form-input${invalid.email ? ' is-invalid' : ''}`}
                  placeholder="name@example.com"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <span className="field-error-msg" id="signup-email-err" style={errorStyle(errors.email)}>{emailErrorText}</span>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-phone">
                  {'Phone Number '}
                  <span className="optional-tag">(Optional)</span>
                </label>
                <input
                  type="tel"
                  id="signup-phone"
                  className="form-input"
                  placeholder="+1 (555) 000-0000"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-password">
                  {'Create Password '}
                  <span className="required-star">*</span>
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="signup-password"
                    className={`form-input${invalid.password ? ' is-invalid' : ''}`}
                    placeholder="At least 8 characters"
                    required
                    autoComplete="new-password"
                    minLength="8"
                    value={password}
                    onChange={handlePasswordInput}
                  />
                  <button
                    type="button"
                    className={`password-toggle-btn${showPassword ? ' active' : ''}`}
                    id="toggle-signup-password"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title="Show password"
                    onClick={() => setShowPassword((shown) => !shown)}
                  >
                    <EyeIcon />
                  </button>
                </div>
                {/* Password Strength Meter */}
                <div className="pw-strength-container" id="pw-strength-box" aria-live="polite">
                  <div className="pw-strength-bar">
                    <div
                      className="pw-strength-fill"
                      id="pw-strength-fill"
                      style={strength ? { width: `${strength.percent}%`, backgroundColor: strength.color } : undefined}
                    ></div>
                  </div>
                  <div className="pw-strength-meta">
                    <span className="pw-strength-label">
                      {'Security: '}
                      <strong id="pw-strength-text" style={strength ? { color: strength.color } : undefined}>
                        {strength ? strength.label : 'None'}
                      </strong>
                    </span>
                    <span className="pw-strength-hint" id="pw-strength-hint">
                      {strength ? strength.hint : 'Use 8+ chars with mix of letters & numbers'}
                    </span>
                  </div>
                </div>
                <span className="field-error-msg" id="signup-password-err" style={errorStyle(errors.password)}>Password must be at least 8 characters long.</span>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-confirm-password">
                  {'Confirm Password '}
                  <span className="required-star">*</span>
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    id="signup-confirm-password"
                    className={`form-input${invalid.confirm ? ' is-invalid' : ''}`}
                    placeholder="Repeat your password"
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={handleConfirmInput}
                  />
                  <button
                    type="button"
                    className={`password-toggle-btn${showConfirm ? ' active' : ''}`}
                    id="toggle-confirm-password"
                    aria-label={showConfirm ? 'Hide password' : 'Show confirm password'}
                    title="Show password"
                    onClick={() => setShowConfirm((shown) => !shown)}
                  >
                    <EyeIcon />
                  </button>
                </div>
                <span className="field-error-msg" id="signup-confirm-err" style={errorStyle(errors.confirm)}>Passwords do not match.</span>
              </div>
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  id="terms-agree"
                  className="custom-checkbox"
                  required
                  checked={termsAccepted}
                  onChange={(event) => setTermsAccepted(event.target.checked)}
                />
                <label htmlFor="terms-agree" className="checkbox-label">
                  {'I agree to the '}
                  <a href="/home#testimonials" target="_blank" className="legal-link">Terms & Conditions</a>
                  {' and '}
                  <a href="/home#testimonials" target="_blank" className="legal-link">Privacy Policy</a>
                  .
                </label>
              </div>
              <span className="field-error-msg" id="signup-terms-err" style={errorStyle(errors.terms)}>You must accept the terms and conditions to proceed.</span>
              <button type="submit" className="btn btn-accent btn-full btn-auth-submit" id="btn-signup-submit" disabled={busy}>
                <span className="btn-text">{busy ? 'Creating Account...' : 'Create Velora Account'}</span>
                <span className="btn-spinner" hidden={!busy}></span>
              </button>
            </form>
            {/* Switch to Login */}
            <div className="auth-card-footer">
              <p>Already a member of Velora?</p>
              <PageLink
                href={redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login'}
                className="auth-switch-link"
                id="link-to-login"
              >
                Sign In →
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
