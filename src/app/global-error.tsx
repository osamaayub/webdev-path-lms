"use client";

import { useEffect } from "react";

/**
 * Last-resort screen when the root layout itself fails. It replaces the whole document,
 * so it can't rely on the app's CSS: styles are inline and the colours match the dark theme.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#070818", color: "#F4F6FB", fontFamily: "system-ui, sans-serif", textAlign: "center", padding: 24 }}>
        <main role="alert" style={{ maxWidth: 520 }}>
          <p style={{ color: "#AEB9CF", margin: 0 }}>WebDev Path</p>
          <h1 style={{ fontSize: 32, margin: "12px 0" }}>The site couldn&apos;t load.</h1>
          <p style={{ color: "#C9D3E6", lineHeight: 1.6 }}>Please try again in a moment. Your progress is saved to your account.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28 }}>
            <button type="button" onClick={reset} style={{ padding: "12px 20px", borderRadius: 12, border: 0, fontWeight: 700, cursor: "pointer", background: "#51BAFF", color: "#06071a" }}>Try again</button>
            {/* A full page load, not client navigation: the app shell is what failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ padding: "12px 20px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", color: "#F4F6FB", textDecoration: "none", fontWeight: 600 }}>Home page</a>
          </div>
          {error.digest && <p style={{ marginTop: 24, fontSize: 13, color: "#8C97AE" }}>Reference: {error.digest}</p>}
        </main>
      </body>
    </html>
  );
}
