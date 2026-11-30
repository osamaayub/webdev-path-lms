"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Icon } from "@/components/icons";

/**
 * Shown when something on a page throws while rendering. The top bar and sidebar stay,
 * so the learner can try again or go somewhere else. Details stay in the console and logs;
 * only the error's reference id (digest) is shown, so it can be quoted in a bug report.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-xl px-4 py-24 text-center">
      <span className="icon-tile mx-auto h-14 w-14"><Icon name="close" size={26} /></span>
      <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight">Something went wrong on this page.</h1>
      <p className="mt-3 text-ink/80">It&apos;s not you. Try again, and if it keeps happening, go back to your course and come back in a minute. Your progress is safe.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-primary">Try again</button>
        <Link href="/learn" className="btn-secondary">Go to my course</Link>
      </div>
      {error.digest && <p className="mt-6 text-[13px] text-muted">Reference: <code>{error.digest}</code></p>}
    </div>
  );
}
