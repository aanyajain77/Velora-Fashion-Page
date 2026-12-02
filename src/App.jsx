import { useLayoutEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom';
import { ShopUIProvider } from './context/ShopUIContext.jsx';
import { beginPageView, documentWasRestored } from './lib/scrollMemory.js';
import Splash from './pages/Splash.jsx';
import Home from './pages/Home.jsx';
import Men from './pages/Men.jsx';
import Women from './pages/Women.jsx';
import Accessories from './pages/Accessories.jsx';
import Footwear from './pages/Footwear.jsx';
import Sale from './pages/Sale.jsx';
import Search from './pages/Search.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Profile from './pages/Profile.jsx';

/*
 * In the original site every link to a page was a full page load: the new
 * page started from scratch at the top. A "page view" key reproduces that:
 * it changes whenever a link navigates (even to the page already open) or
 * the path changes through back/forward, and everything keyed by it is
 * re-created. Same-page "#..." links never change it.
 */
function usePageView() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const view = useRef(null);

  if (view.current === null) {
    // first page of this document
    view.current = { key: 0, location, fresh: !documentWasRestored() };
    beginPageView(!view.current.fresh);
  } else if (view.current.location !== location) {
    const pathChanged = view.current.location.pathname !== location.pathname;
    if (pathChanged || navigationType !== 'POP') {
      view.current.key += 1;
      view.current.fresh = navigationType !== 'POP';
      beginPageView(!view.current.fresh);
    }
    view.current.location = location;
  }

  const { key, fresh } = view.current;

  // A page opened through a link starts at the top; one reached by reload or
  // Back/Forward gets its previous scroll position back once it has rendered.
  useLayoutEffect(() => {
    if (key > 0 && fresh) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [key, fresh]);

  return key;
}

/*
 * Old ".html" addresses (bookmarks, emailed links) are sent to the clean
 * route, keeping the query string and "#..." part.
 */
function LegacyHtmlRedirect() {
  const { pathname, search, hash } = useLocation();
  if (!/\.html$/i.test(pathname)) return null;
  const clean = pathname.replace(/\.html$/i, '');
  const to = clean === '/index' ? '/' : clean;
  return <Navigate to={to + search + hash} replace />;
}

/*
 * "/" is the splash page; every other page has a clean path ("/home",
 * "/men", ...).
 */
export default function App() {
  const pageView = usePageView();

  return (
    <ShopUIProvider key={pageView}>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/footwear" element={<Footwear />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/search" element={<Search />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<LegacyHtmlRedirect />} />
      </Routes>
    </ShopUIProvider>
  );
}
