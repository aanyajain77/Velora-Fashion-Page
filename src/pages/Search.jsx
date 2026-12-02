import { useCallback, useEffect, useRef, useState } from 'react';
import usePageHead from '../lib/usePageHead.js';
import usePageEffects from '../hooks/usePageEffects.js';
import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import AuthModal from '../components/AuthModal.jsx';
import PageLink from '../components/PageLink.jsx';
import SearchCard from '../components/SearchCard.jsx';
import { Products } from '../lib/products.js';
import styleCss from '../styles/style.css?url';
import veloraAppCss from '../styles/velora-app.css?url';

// Same Google Fonts request the original search.html made.
const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap';

/*
 * Search page (behaviour of js/search-page.js).
 *
 *  - The search box is focused on load and results render as the user types.
 *  - Matching uses Products.search (name, category, subcategory, gender,
 *    colours, badge, description, sizes; partial, case-insensitive).
 *  - The query lives in the URL (search.html?q=dress): it is read on load,
 *    updated as the user types, and submitted with Enter, so results survive
 *    a refresh and the link can be shared.
 *  - Empty box: category links and popular products. No matches: an empty
 *    state with Clear Search and Continue Shopping.
 */
const QUERY_PARAM = 'q';
const MAX_QUERY = 80;
const DEBOUNCE_MS = 80;
const FEATURED_LIMIT = 8;
const FEATURED_BADGES = ['best seller', 'bestseller', 'popular', 'trending', 'must have'];
const INITIAL_EMPTY_TEXT =
  "We couldn't find anything matching your search. Try a different word, a category like “dress” or “sneakers”, or a colour.";

function cleanQuery(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, MAX_QUERY);
}

function queryFromUrl() {
  try { return cleanQuery(new URL(window.location.href).searchParams.get(QUERY_PARAM)); } catch (e) { return ''; }
}

/** Keep ?q= in sync with the box without adding history entries. */
function writeUrl(query) {
  if (!window.history || typeof window.history.replaceState !== 'function') return;
  const url = new URL(window.location.href);
  if (query) url.searchParams.set(QUERY_PARAM, query);
  else url.searchParams.delete(QUERY_PARAM);
  window.history.replaceState(window.history.state, '', url.toString());
}

function featuredProducts() {
  const all = Products.all();
  const popular = all.filter((p) => p.badge && FEATURED_BADGES.includes(p.badge.toLowerCase()));
  const list = popular.length >= 4 ? popular : popular.concat(all.filter((p) => !popular.includes(p)));
  return list.slice(0, FEATURED_LIMIT);
}

export default function Search() {
  const ready = usePageHead({
    title: 'Search | Velora',
    stylesheets: [FONTS, styleCss, veloraAppCss],
  });
  usePageEffects(ready);

  const inputRef = useRef(null);
  const timer = useRef(0);
  const lastRendered = useRef(null);

  // What is on screen. `mode`: 'start' (empty box) | 'empty' (no matches) | 'results'.
  const [view, setView] = useState({ mode: 'start', query: '', matches: [], count: '', emptyText: INITIAL_EMPTY_TEXT });
  const [clearHidden, setClearHidden] = useState(true);
  const [featured, setFeatured] = useState(null); // filled the first time the start state is shown

  /** Render whatever matches the current box contents. */
  const render = useCallback(() => {
    const input = inputRef.current;
    const query = cleanQuery(input.value);
    setClearHidden(!input.value);
    writeUrl(query);
    if (query === lastRendered.current) return;
    lastRendered.current = query;

    if (!query) {
      setView((v) => ({ ...v, mode: 'start', query, matches: [], count: '' }));
      setClearHidden(true);
      document.title = 'Search | Velora';
      setFeatured((list) => list || featuredProducts());
      return;
    }
    const matches = Products.search(query);
    if (matches.length === 0) {
      setView({
        mode: 'empty',
        query,
        matches: [],
        emptyText: `We couldn't find anything matching “${query}”. Try a different word, a category like “dress” or “sneakers”, or a colour.`,
        count: `0 results for “${query}”`,
      });
      document.title = `No results for “${query}” | Velora`;
      return;
    }
    setView((v) => ({
      ...v,
      mode: 'results',
      query,
      matches,
      count: `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query}”`,
    }));
    document.title = `“${query}” | Search | Velora`;
  }, []);

  const scheduleRender = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(render, DEBOUNCE_MS);
  }, [render]);

  const clearSearch = useCallback(() => {
    window.clearTimeout(timer.current);
    inputRef.current.value = '';
    render();
    inputRef.current.focus();
  }, [render]);

  function handleSubmit(event) {
    // Enter: render immediately (the form's GET fallback is only for no-JS).
    event.preventDefault();
    window.clearTimeout(timer.current);
    const input = inputRef.current;
    input.value = cleanQuery(input.value);
    render();
    if (!input.value) input.focus();
  }

  useEffect(() => {
    if (!ready) return undefined;
    const input = inputRef.current;

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && document.activeElement === input && input.value) clearSearch();
    };
    // Back/forward with a different ?q= in the same document.
    const onPopState = () => {
      input.value = queryFromUrl();
      render();
    };
    input.addEventListener('search', scheduleRender); // native clear control, where shown
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);

    input.value = queryFromUrl();
    render();
    input.focus({ preventScroll: true });
    if (input.value) input.setSelectionRange(input.value.length, input.value.length);

    return () => {
      window.clearTimeout(timer.current);
      input.removeEventListener('search', scheduleRender);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onPopState);
    };
  }, [ready, render, scheduleRender, clearSearch]);

  if (!ready) return null;

  return (
    <>
      {/* Top Announcement Bar */}
      <TopBar />

      {/* Header & Navigation */}
      <Header aboutHref="/home#testimonials" />

      {/* Product search */}
      <main className="cart-section search-section">
        <div className="container">
          <div className="cart-header search-header">
            <h1 className="section-title">Search</h1>
            <span className="cart-count-label" id="search-count-label" aria-live="polite">{view.count}</span>
          </div>
          <form
            className="search-form"
            id="search-form"
            role="search"
            action="/search"
            method="get"
            noValidate
            onSubmit={handleSubmit}
          >
            <label className="search-form__label" htmlFor="search-input">Search the collection</label>
            <div className="search-form__field">
              <svg
                className="search-form__icon"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                ref={inputRef}
                type="search"
                id="search-input"
                name="q"
                className="search-form__input"
                placeholder="Search for products, styles and more"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                maxLength="80"
                enterKeyHint="search"
                aria-describedby="search-count-label"
                onInput={scheduleRender}
              />
              <button
                type="button"
                className="search-form__clear"
                id="search-clear"
                aria-label="Clear search"
                hidden={clearHidden}
                onClick={clearSearch}
              >
                Clear
              </button>
              <button type="submit" className="search-form__submit" aria-label="Search">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            </div>
            <p className="search-form__hint">Try a product name, category, colour or style, for example “linen shirt”, “sneakers” or “gold”.</p>
          </form>
          {/* Initial state: shown while the search box is empty */}
          <div className="search-start" id="search-start" hidden={view.mode !== 'start'}>
            <h2 className="search-start__title">Browse by category</h2>
            <div className="search-chips">
              <PageLink href="/men" className="search-chip">Men</PageLink>
              <PageLink href="/women" className="search-chip">Women</PageLink>
              <PageLink href="/accessories" className="search-chip">Accessories</PageLink>
              <PageLink href="/footwear" className="search-chip">Footwear</PageLink>
              <PageLink href="/sale" className="search-chip search-chip--sale">Sale</PageLink>
            </div>
            <div className="section-header search-start__header">
              <h2 className="section-title">Popular Right Now</h2>
              <PageLink href="/home#best-sellers" className="view-all-link">View All →</PageLink>
            </div>
            <div className="product-grid" id="search-featured" aria-label="Popular products">
              {featured && featured.map((product) => <SearchCard key={product.id} product={product} />)}
            </div>
          </div>
          {/* Empty state: no products match */}
          <div className="cart-empty search-empty" id="search-empty" hidden={view.mode !== 'empty'}>
            <svg
              className="cart-empty__icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
            <h2 className="cart-empty__title">No products found</h2>
            <p className="cart-empty__text" id="search-empty-text">{view.emptyText}</p>
            <div className="search-empty__actions">
              <button type="button" className="btn btn-primary" id="search-empty-clear" onClick={clearSearch}>Clear Search</button>
              <PageLink href="/home" className="btn btn-secondary">Continue Shopping</PageLink>
            </div>
          </div>
          {/* Matching products (the cards are rebuilt for every new query) */}
          <div className="product-grid search-grid" id="search-grid" hidden={view.mode !== 'results'} aria-label="Search results">
            {view.matches.map((product) => <SearchCard key={`${view.query}:${product.id}`} product={product} />)}
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <Footer newArrivalsHref="/home#new-arrivals" />

      {/* Pure CSS Login & Sign Up Modal */}
      <AuthModal />
    </>
  );
}
