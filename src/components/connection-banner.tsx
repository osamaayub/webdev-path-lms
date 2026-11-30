"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

const subscribe = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};

/** A thin notice while the browser is offline, so failed saves don't come as a surprise. */
export function ConnectionBanner() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  if (online) return null;
  return (
    <div role="status" className="sticky top-16 z-30 flex items-center justify-center gap-2 border-b border-warn/30 bg-warn-soft px-4 py-2 text-[14px] text-warn">
      <Icon name="close" size={14} /> You&apos;re offline. Quizzes, submissions and progress will save again once you reconnect.
    </div>
  );
}
