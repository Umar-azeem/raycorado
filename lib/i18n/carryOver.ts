"use client";

import { useEffect, useRef } from "react";

// Switching language opens the same page in the other language. Without this, a
// half-filled form or an adjusted calculator would start again from scratch.
// Values stay in memory only: nothing is stored on the device.
const readers = new Map<string, () => unknown>();
const kept = new Map<string, unknown>();

/** Called by the language switcher just before it navigates. */
export function keepPageState() {
  kept.clear();
  readers.forEach((read, key) => kept.set(key, read()));
}

/** What this component held before the switch, if anything. */
export function keptState<T>(key: string): T | undefined {
  return kept.get(key) as T | undefined;
}

export function useKeepState(key: string, read: () => unknown) {
  const latest = useRef(read);
  useEffect(() => {
    latest.current = read;
  });
  useEffect(() => {
    kept.delete(key); // used once, by the page that just opened
    readers.set(key, () => latest.current());
    return () => {
      readers.delete(key);
    };
  }, [key]);
}
