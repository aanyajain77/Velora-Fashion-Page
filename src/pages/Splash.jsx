import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import usePageHead from '../lib/usePageHead.js';
import splashCss from '../styles/splash.css?url';

// Same Google Fonts request the original index.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';

// The original page used <meta http-equiv="refresh" content="3;url=home.html">.
const REDIRECT_DELAY_MS = 3000;

export default function Splash() {
  const navigate = useNavigate();
  const ready = usePageHead({
    title: 'Velora | Curating Collection',
    stylesheets: [FONTS, splashCss],
  });

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => navigate('/home'), REDIRECT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [ready, navigate]);

  if (!ready) return null;

  return (
    <main className="loader-wrapper">
      {/* Brand Luxury Symbol Logo */}
      <div className="brand-logo-symbol">V</div>
      {/* Subtitle Text */}
      <p className="loading-status-text">Curating the collection</p>
      {/* Progress Line */}
      <div className="progress-bar-track">
        <div className="progress-bar-fill"></div>
      </div>
    </main>
  );
}
