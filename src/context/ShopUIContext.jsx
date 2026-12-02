import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Toast from '../components/Toast.jsx';
import VariantPicker from '../components/VariantPicker.jsx';
import { Products } from '../lib/products.js';
import { Cart, Wishlist } from '../lib/store.js';

/*
 * Shopping UI shared by the pages (behaviour of js/cart-ui.js and
 * js/wishlist-ui.js):
 *
 *   toast(message, options)   confirmation toast with an optional action link
 *   requestAdd(product, preset)  add to bag; products with sizes/colours open
 *                                the options picker first
 *   toggleWishlist(product)   save / remove a product, with a toast
 *
 * The toast and the picker are created the first time they are needed and
 * rendered at the end of <body>, as the original scripts did.
 */
const CART_URL = '/cart';
const WISHLIST_URL = '/wishlist';

const ShopUIContext = createContext(null);

export function useShopUI() {
  return useContext(ShopUIContext);
}

export function variantLabel(product, size, color) {
  const parts = [];
  if (size) parts.push(`${Products.sizeLabel(product)} ${size}`);
  if (color) parts.push(color);
  return parts.join(' · ');
}

const CLOSED_PICKER = { built: false, product: null, size: '', color: '', qty: 1, error: '', hidden: true, open: false };

export function ShopUIProvider({ children }) {
  // ------------------------------------------------------------------ toast
  const [toastHost, setToastHost] = useState(false);
  const [toastBox, setToastBox] = useState(null); // { id, message, options, visible }
  const toastId = useRef(0);
  const toastTimer = useRef(0);

  const hideToast = useCallback(() => {
    window.clearTimeout(toastTimer.current);
    const id = toastId.current;
    setToastBox((box) => (box && box.id === id ? { ...box, visible: false } : box));
    window.setTimeout(() => {
      setToastBox((box) => (box && box.id === id ? null : box));
    }, 250);
  }, []);

  const toast = useCallback((message, options = {}) => {
    toastId.current += 1;
    const id = toastId.current;
    setToastHost(true);
    setToastBox({ id, message, options, visible: false });
    // next frame so the transition runs
    window.requestAnimationFrame(() => {
      setToastBox((box) => (box && box.id === id ? { ...box, visible: true } : box));
    });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(hideToast, options.duration || 3500);
  }, [hideToast]);

  // ----------------------------------------------------------------- picker
  const [picker, setPicker] = useState(CLOSED_PICKER);
  const pickerRef = useRef(null);       // picker root element
  const live = useRef({ product: null, size: '', color: '', qty: 1, hidden: true, returnFocus: null });

  const addToCart = useCallback((product, options) => {
    const line = Cart.add(product.id, options);
    if (!line) {
      toast('Sorry, this product is unavailable.', { tone: 'error' });
      return null;
    }
    const variant = variantLabel(product, line.size, line.color);
    toast(`Added to bag: ${product.name}${variant ? ` (${variant})` : ''}`, { actionLabel: 'View Bag', actionHref: CART_URL });
    return line;
  }, [toast]);

  const selectSize = useCallback((size) => {
    const product = live.current.product;
    if (!product) return;
    live.current.size = product.sizes.includes(size) ? size : '';
    setPicker((p) => ({ ...p, size: live.current.size, error: '' }));
  }, []);

  const selectColor = useCallback((color) => {
    const product = live.current.product;
    if (!product) return;
    live.current.color = product.colors.some((c) => c.name === color) ? color : '';
    setPicker((p) => ({ ...p, color: live.current.color, error: '' }));
  }, []);

  const setQty = useCallback((q) => {
    live.current.qty = Math.min(10, Math.max(1, Math.floor(Number(q)) || 1));
    setPicker((p) => ({ ...p, qty: live.current.qty }));
  }, []);

  const stepQty = useCallback((step) => setQty(live.current.qty + step), [setQty]);

  const openPicker = useCallback((product, preset = {}) => {
    const state = live.current;
    state.product = product;
    state.returnFocus = document.activeElement;
    state.size = product.sizes.includes(preset.size || '') ? preset.size : '';
    state.color = product.colors.some((c) => c.name === (preset.color || '')) ? preset.color : '';
    state.qty = Math.min(10, Math.max(1, Math.floor(Number(preset.qty || 1)) || 1));
    state.hidden = false;

    flushSync(() => {
      setPicker((p) => ({
        built: true, product, size: state.size, color: state.color, qty: state.qty, error: '', hidden: false, open: p.open,
      }));
    });
    document.body.classList.add('velora-modal-open');
    window.requestAnimationFrame(() => setPicker((p) => ({ ...p, open: true })));

    const root = pickerRef.current;
    if (root) {
      const first = root.querySelector('[data-size]') || root.querySelector('[data-color]') || root.querySelector('.velora-picker__add');
      if (first) first.focus();
    }
  }, []);

  const closePicker = useCallback(() => {
    const state = live.current;
    if (state.hidden) return;
    setPicker((p) => ({ ...p, open: false }));
    document.body.classList.remove('velora-modal-open');
    window.setTimeout(() => {
      state.hidden = true;
      setPicker((p) => ({ ...p, hidden: true }));
    }, 200);
    if (state.returnFocus && typeof state.returnFocus.focus === 'function') state.returnFocus.focus();
    state.product = null;
  }, []);

  const confirmPicker = useCallback(() => {
    const { product: p, size, color, qty } = live.current;
    if (!p) return;
    if (p.sizes.length && !size) {
      setPicker((s) => ({ ...s, error: `Please select a ${Products.sizeLabel(p).toLowerCase()}.` }));
      return;
    }
    if (p.colors.length && !color) {
      setPicker((s) => ({ ...s, error: 'Please select a colour.' }));
      return;
    }
    addToCart(p, { size, color, qty });
    closePicker();
  }, [addToCart, closePicker]);

  // Escape closes the picker
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !live.current.hidden) closePicker();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closePicker]);

  // Leaving the page (this provider is re-created per page view) drops timers and the scroll lock.
  useEffect(() => () => {
    window.clearTimeout(toastTimer.current);
    document.body.classList.remove('velora-modal-open');
  }, []);

  // ---------------------------------------------------------- add flow
  /**
   * Entry point for every "add" button. Adds immediately when the product
   * has no options (or the preset already satisfies them), otherwise opens
   * the picker.
   */
  const requestAdd = useCallback((product, preset = {}) => {
    if (!product) {
      toast('Sorry, this product is no longer available.', { tone: 'error' });
      return;
    }
    const sizeOk = product.sizes.length === 0 || product.sizes.includes(preset.size);
    const colorOk = product.colors.length === 0 || product.colors.some((c) => c.name === preset.color);
    if (sizeOk && colorOk) addToCart(product, { size: preset.size, color: preset.color, qty: preset.qty || 1 });
    else openPicker(product, preset);
  }, [toast, addToCart, openPicker]);

  const toggleWishlist = useCallback((product) => {
    if (!product) {
      toast('Sorry, this product is no longer available.', { tone: 'error' });
      return false;
    }
    const saved = Wishlist.toggle(product.id);
    if (saved) toast(`Saved to wishlist: ${product.name}`, { actionLabel: 'View Wishlist', actionHref: WISHLIST_URL });
    else toast(`Removed from wishlist: ${product.name}`, { actionLabel: 'Undo', onAction: () => Wishlist.add(product.id) });
    return saved;
  }, [toast]);

  const api = useMemo(
    () => ({ toast, hideToast, requestAdd, openPicker, closePicker, toggleWishlist, variantLabel, CART_URL, WISHLIST_URL }),
    [toast, hideToast, requestAdd, openPicker, closePicker, toggleWishlist]
  );

  return (
    <ShopUIContext.Provider value={api}>
      {children}
      {toastHost && <Toast box={toastBox} onHide={hideToast} />}
      {picker.built && (
        <VariantPicker
          ref={pickerRef}
          state={picker}
          onClose={closePicker}
          onSelectSize={selectSize}
          onSelectColor={selectColor}
          onStep={stepQty}
          onConfirm={confirmPicker}
        />
      )}
    </ShopUIContext.Provider>
  );
}
