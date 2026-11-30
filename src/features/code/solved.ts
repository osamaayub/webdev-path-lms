"use client";

import { useSyncExternalStore } from "react";

// Solved challenges and saved code live in this browser (localStorage), like a scratchpad.
// Storage can be missing or full (private mode, embedded views), so every access is guarded.

const SOLVED_KEY = "wdp:challenges:solved";
const codeKey = (slug: string) => `wdp:challenges:code:${slug}`;
const EMPTY: readonly string[] = [];

let cache: readonly string[] | undefined;
const listeners = new Set<() => void>();

function read(): readonly string[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(SOLVED_KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === SOLVED_KEY) {
      cache = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function markSolved(slug: string) {
  const current = read();
  if (current.includes(slug)) return;
  cache = [...current, slug];
  try {
    localStorage.setItem(SOLVED_KEY, JSON.stringify(cache));
  } catch {
    // Not saved, but still shown as solved for this visit.
  }
  listeners.forEach((l) => l());
}

/** Slugs of solved challenges. Empty during server rendering. */
export function useSolved(): readonly string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function loadCode(slug: string): string | null {
  try {
    return localStorage.getItem(codeKey(slug));
  } catch {
    return null;
  }
}

export function saveCode(slug: string, code: string) {
  try {
    localStorage.setItem(codeKey(slug), code);
  } catch {
    // Storage full or blocked: the code stays in the editor for this visit.
  }
}

export function clearCode(slug: string) {
  try {
    localStorage.removeItem(codeKey(slug));
  } catch {
    // Nothing to clear.
  }
}
