"use client";

import { useSyncExternalStore } from "react";
import { useSolved } from "@/features/code/solved";
import { useProgress } from "@/features/progress/store";

// Finished lesson steps, kept in this browser. The weekly quiz and coding challenges
// have their own records (the account and solved challenges), so those steps count as
// done automatically once the quiz is passed or the challenge is solved.

const KEY = "wdp:steps:done";
const EMPTY: readonly string[] = [];
let cache: readonly string[] | undefined;
const listeners = new Set<() => void>();

function read(): readonly string[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: readonly string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Kept for this visit only.
  }
  listeners.forEach((l) => l());
}

export function setStepDone(key: string, done: boolean) {
  const current = read();
  if (done === current.includes(key)) return;
  write(done ? [...current, key] : current.filter((k) => k !== key));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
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

const useMarked = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export type StepRef = { key: string; kind: string; lessonId: string; challengeSlug?: string };

/** Returns a function that says whether a step is finished. */
export function useStepDone() {
  const marked = useMarked();
  const solved = useSolved();
  const { completed } = useProgress();
  return (s: StepRef) => {
    if (s.kind === "quiz") return completed.includes(s.lessonId);
    if (s.kind === "challenge" && s.challengeSlug && solved.includes(s.challengeSlug)) return true;
    return marked.includes(s.key);
  };
}
