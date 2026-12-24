import { useSyncExternalStore } from 'react';
import { unstable_batchedUpdates } from 'react-dom';

// One native subscription per query. A motion-preference change can otherwise
// synchronously notify hundreds of independently subscribed reference nodes.
const stores = new Map();
const serverSnapshot = () => false;
const serverStore = { subscribe: () => () => {}, snapshot: serverSnapshot };

function mediaStore(query) {
  if (typeof window === 'undefined') return serverStore;
  if (stores.has(query)) return stores.get(query);
  const media = window.matchMedia(query);
  const listeners = new Set();
  const changed = () => unstable_batchedUpdates(() => {
    for (const listener of [...listeners]) listener();
  });
  const store = {
    snapshot: () => media.matches,
    subscribe: listener => {
      if (listeners.size === 0) media.addEventListener('change', changed);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) media.removeEventListener('change', changed);
      };
    },
  };
  stores.set(query, store);
  return store;
}

export function useMediaQuery(query) {
  const store = mediaStore(query);
  return useSyncExternalStore(store.subscribe, store.snapshot, serverSnapshot);
}
