import { useEffect, useState } from 'react';
import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import AuthFooter from '../components/AuthFooter.jsx';
import EyeIcon from '../components/EyeIcon.jsx';
import PageLink from '../components/PageLink.jsx';
import { Auth, initAuthWatcher } from '../lib/auth.js';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';
import profileCss from '../styles/profile_style.css?url';

// Same Google Fonts request the original reset-password.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

const errorStyle = (shown) => (shown === null ? undefined : { display: shown ? 'block' : 'none' });

/*
 * "Set new password" page reached from the password-recovery email
 * (behaviour of the controller script in reset-password.html).
 */
export default function ResetPassword() {
  const ready = usePageHead({
    title: 'Set New Password | Velora Fashion',
    description: 'Set a new secure password for your Velora account.',
    stylesheets: [FONTS, styleCss, veloraAppCss, profileCss],
    bodyClass: 'auth-page-body',
  });
  usePageEffects(ready);

  // This page loaded js/auth.js, which keeps the profile in step with the session.
  useEffect(() => initAuthWatcher(), []);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [strength, setStrength] = useState(null);
  const [lengthError, setLengthError] = useState(null);
  const [matchError, setMatchError] = useState(null);
  const [alert, setAlert] = useState({ hidden: true, text: '' });
  const [success, setSuccess] = useState({ hidden: true, text: '' });
  const [busy, setBusy] = useState(false);

  function handlePasswordInput(event) {
    const pw = event.target.value;
    setPassword(pw);
    const result = Auth.evaluatePasswordStrength(pw);
    setStrength({
      percent: result.percent,
      color: result.color,
      label: pw ? result.label : 'None',
      hint: result.tips.length ? 'Required: ' + result.tips.join(', ') : 'Optimal strength.',
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setAlert((a) => ({ ...a, hidden: true }));
    setSuccess((s) => ({ ...s, hidden: true }));

    if (password.length < 8) {
      setLengthError(true);
      return;
    }
    setLengthError(false);

    if (password !== confirm) {
      setMatchError(true);
      return;
    }
    setMatchError(false);

    setBusy(true);

    try {
      await Auth.updatePassword(password);
      setSuccess({ hidden: false, text: 'Your password has been successfully updated. Redirecting to profile...' });
      setTimeout(() => {
        window.location.href = '/profile';
      }, 1200);
    } catch (err) {
      setAlert({ hidden: false, text: err.message || 'Unable to update password. Recovery link may have expired.' });
      setBusy(false);
    }
  }

  if (!ready) return null;

  return (
    <>
      {/* Announcement Bar */}
      <TopBar text="Velora Account Security & Password Recovery" />

      {/* Header */}
      <header className="site-header">
        <div className="container header-container" style={{ justifyContent: 'center' }}>
          <PageLink href="/home" className="brand-logo">
            <span className="brand-name">Velora</span>
            <span className="brand-tagline">LIVE YOUR STYLE</span>
          </PageLink>
        </div>
      </header>

      {/* Main Section */}
      <main className="auth-page-section">
        <div className="auth-card-container">
          <div className="auth-card">
            <div className="auth-card-header">
              <span className="auth-pre-title">Security Update</span>
              <h1 className="auth-card-title">Set New Password</h1>
              <p className="auth-card-subtitle">Choose a new, robust password to secure your Velora account.</p>
            </div>
            <div id="reset-alert" className="auth-alert" role="alert" hidden={alert.hidden}>
              <span className="auth-alert-icon">⚠️</span>
              {' '}
              <span id="reset-alert-text" className="auth-alert-text">{alert.text}</span>
            </div>
            <div id="reset-success" className="auth-success" role="status" hidden={success.hidden}>
              <span className="auth-alert-icon">✓</span>
              {' '}
              <span id="reset-success-text" className="auth-alert-text">{success.text}</span>
            </div>
            <form id="reset-password-form" className="auth-form" noValidate onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="new-password">New Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="new-password"
                    className="form-input"
                    placeholder="At least 8 characters"
                    required
                    minLength="8"
                    value={password}
                    onChange={handlePasswordInput}
                  />
                  <button
                    type="button"
                    className={`password-toggle-btn${showPassword ? ' active' : ''}`}
                    id="toggle-new-password"
                    aria-label="Show password"
                    onClick={() => setShowPassword((shown) => !shown)}
                  >
                    <EyeIcon />
                  </button>
                </div>
                {/* Strength Meter */}
                <div className="pw-strength-container" aria-live="polite">
                  <div className="pw-strength-bar">
                    <div
                      className="pw-strength-fill"
                      id="new-pw-fill"
                      style={strength ? { width: `${strength.percent}%`, backgroundColor: strength.color } : undefined}
                    ></div>
                  </div>
                  <div className="pw-strength-meta">
                    <span className="pw-strength-label">
                      {'Strength: '}
                      <strong id="new-pw-label" style={strength ? { color: strength.color } : undefined}>
                        {strength ? strength.label : 'None'}
                      </strong>
                    </span>
                    <span className="pw-strength-hint" id="new-pw-hint">
                      {strength ? strength.hint : '8+ chars with letters, numbers, symbols'}
                    </span>
                  </div>
                </div>
                <span className="field-error-msg" id="new-pw-err" style={errorStyle(lengthError)}>Password must be at least 8 characters.</span>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="confirm-new-password">Confirm New Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    id="confirm-new-password"
                    className="form-input"
                    placeholder="Repeat new password"
                    required
                    value={confirm}
                    onChange={(event) => setConfirm(event.target.value)}
                  />
                  <button
                    type="button"
                    className={`password-toggle-btn${showConfirm ? ' active' : ''}`}
                    id="toggle-confirm-new-password"
                    aria-label="Show password"
                    onClick={() => setShowConfirm((shown) => !shown)}
                  >
                    <EyeIcon />
                  </button>
                </div>
                <span className="field-error-msg" id="confirm-new-pw-err" style={errorStyle(matchError)}>Passwords do not match.</span>
              </div>
              <button type="submit" className="btn btn-primary btn-full" id="btn-submit-reset" disabled={busy}>
                <span className="btn-text">{busy ? 'Updating...' : 'Update Password'}</span>
                <span className="btn-spinner" hidden={!busy}></span>
              </button>
            </form>
            <div className="auth-card-footer">
              <PageLink href="/login" className="auth-switch-link">← Return to Sign In</PageLink>
            </div>
          </div>
        </div>
      </main>

      <AuthFooter showPayments={false} />
    </>
  );
}
