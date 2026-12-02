import { useEffect, useState, useSyncExternalStore } from 'react';

/*
 * Re-render a component whenever a Velora store (cart, wishlist, profile,
 * prefs) changes. The stores announce every change with a "velora:change"
 * event on `document` (this tab and, via the storage layer, other tabs).
 *
 * Usage: call useStore() in the component, then read Cart / Wishlist /
 * Profile directly while rendering.
 */
let version = 0;
const listeners = new Set();

document.addEventListener('velora:change', () => {
  version += 1;
  listeners.forEach((listener) => listener());
});

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getVersion = () => version;

export default function useStore() {
  return useSyncExternalStore(subscribe, getVersion);
}

/**
 * Counter that goes up each time one of the named stores changes (or a change
 * without a store name is announced). The original page scripts rebuilt their
 * lists from scratch on these events; pages use the counter as a React key to
 * do the same.
 */
export function useStoreTick(stores) {
  const [tick, setTick] = useState(0);
  const names = stores.join(',');
  useEffect(() => {
    const onChange = (event) => {
      const store = event.detail && event.detail.store;
      if (!store || names.split(',').includes(store)) setTick((n) => n + 1);
    };
    document.addEventListener('velora:change', onChange);
    return () => document.removeEventListener('velora:change', onChange);
  }, [names]);
  return tick;
}
