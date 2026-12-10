"use client";

import { useCallback, useSyncExternalStore, type RefObject } from "react";

function subscribeToNavigation(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
  };
}

/**
 * Retains `loading="lazy"` for below-the-fold images on normal initial loads,
 * while promoting images to `loading="eager"` when the user lands directly on
 * a matching hash anchor (e.g. `/#projects`) or when the element starts in view.
 */
export function useViewportEager(
  ref: RefObject<HTMLElement | null>,
  anchorHashes: string[]
): boolean {
  const hashKey = anchorHashes.map((h) => h.toLowerCase()).join(",");

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return false;

    const currentHash = window.location.hash.toLowerCase();
    if (hashKey.split(",").includes(currentHash)) {
      return true;
    }

    const el = ref.current;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight + 120 && rect.bottom > 0;
  }, [ref, hashKey]);

  return useSyncExternalStore(subscribeToNavigation, getSnapshot, () => false);
}
