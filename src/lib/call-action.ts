import type { ActionResult } from "@/server/action-result";

/**
 * Calls a Server Action from the browser and never throws. Server Actions already turn
 * their own errors into { ok: false }, but the request itself can still fail: no internet,
 * a timeout, or an old tab calling an action from a previous deploy. Those become a clear
 * message instead of an unhandled rejection that would crash the page.
 */
export async function callAction<T>(run: () => Promise<ActionResult<T>>): Promise<ActionResult<T>> {
  try {
    return await run();
  } catch (err) {
    console.error(err);
    const offline = typeof navigator !== "undefined" && !navigator.onLine;
    return {
      ok: false,
      error: offline
        ? "You're offline. Check your connection and try again."
        : "Couldn't reach the server. Refresh the page and try again.",
    };
  }
}
