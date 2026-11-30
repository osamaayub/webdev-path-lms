"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import type { ChallengeTest } from "@/content";
import { buildTestDocument, newToken, type LogLine, type SandboxMessage, type TestResult } from "../sandbox";
import { clearCode, loadCode, markSolved, saveCode, useSolved } from "../solved";
import { useMounted } from "../use-mounted";
import { CodeEditor } from "./code-editor";

const TIMEOUT_MS = 4000;

type Run =
  | { status: "idle" }
  | { status: "running" }
  | { status: "done"; results: TestResult[]; logs: LogLine[]; error: string | null }
  | { status: "timeout" };

type Props = { slug: string; starter: string; tests: ChallengeTest[]; hints: string[]; solution: string; nextHref?: string };

/** Editor, test runner, hints and solution for one coding challenge. */
export function ChallengeRunner(props: Props) {
  // Saved code lives in localStorage, so the editor renders in the browser only.
  if (!useMounted()) return <div className="panel grid h-80 place-items-center text-muted">Loading the editor...</div>;
  return <Runner {...props} />;
}

function Runner({ slug, starter, tests, hints, solution, nextHref }: Props) {
  const [code, setCode] = useState(() => loadCode(slug) ?? starter);
  const [run, setRun] = useState<Run>({ status: "idle" });
  const [attempts, setAttempts] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [doc, setDoc] = useState<{ html: string; token: string } | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const solved = useSolved().includes(slug);

  // Save as you type, a moment after the last key press.
  useEffect(() => {
    const t = setTimeout(() => (code === starter ? clearCode(slug) : saveCode(slug, code)), 400);
    return () => clearTimeout(t);
  }, [code, slug, starter]);

  useEffect(() => {
    if (!doc) return;
    const onMessage = (e: MessageEvent) => {
      const data = e.data as (SandboxMessage & { __wdp?: string }) | undefined;
      if (e.source !== frame.current?.contentWindow || data?.__wdp !== doc.token || data.kind !== "results") return;
      setRun({ status: "done", results: data.results, logs: data.logs, error: data.error });
      setDoc(null);
      if (data.results.length > 0 && data.results.every((r) => r.pass)) markSolved(slug);
    };
    const timer = setTimeout(() => {
      setRun({ status: "timeout" });
      setDoc(null); // Removing the iframe stops the code.
    }, TIMEOUT_MS);
    window.addEventListener("message", onMessage);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
    };
  }, [doc, slug]);

  function runTests() {
    const token = newToken();
    setRun({ status: "running" });
    setAttempts((a) => a + 1);
    setDoc({ html: buildTestDocument(code, tests, token), token });
  }

  function reset() {
    if (code !== starter && !window.confirm("Replace your code with the starter code?")) return;
    setCode(starter);
    setRun({ status: "idle" });
  }

  const passed = run.status === "done" ? run.results.filter((r) => r.pass).length : 0;
  const allPassed = run.status === "done" && passed === tests.length;

  return (
    <div className="space-y-5">
      <CodeEditor value={code} onChange={setCode} onRun={runTests} label="Your solution" language="JavaScript" />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={runTests} disabled={run.status === "running"} className="btn-primary disabled:opacity-60">
          <Icon name="play" size={16} /> {run.status === "running" ? "Running..." : "Run tests"}
        </button>
        <button type="button" onClick={reset} className="btn-secondary">Reset code</button>
        {solved && (
          <span className="inline-flex items-center gap-2 rounded-lg bg-ok-soft px-3 py-1.5 text-[14px] font-semibold text-ok">
            <Icon name="check" size={16} /> Solved
          </span>
        )}
      </div>

      {/* Hidden sandbox: opaque origin, scripts only. Recreated for every run. */}
      {doc && <iframe ref={frame} key={doc.token} srcDoc={doc.html} sandbox="allow-scripts" title="Test runner" className="hidden" />}

      <section aria-live="polite" aria-label="Test results">
        {run.status === "timeout" && (
          <p className="rounded-2xl border border-bad/40 bg-bad-soft p-4">
            No result after {TIMEOUT_MS / 1000} seconds, so the run was stopped. Look for a loop that never ends or a promise that never resolves.
          </p>
        )}
        {run.status === "done" && (
          <div className="panel p-5">
            <h3 className={`flex items-center gap-2 text-lg font-bold ${allPassed ? "text-ok" : ""}`}>
              {allPassed ? <><Icon name="check" /> All {tests.length} tests pass. Nice work!</> : `${passed} of ${tests.length} tests pass`}
            </h3>
            {run.error && <p className="mt-3 rounded-xl bg-bad-soft p-3 font-mono text-[14px] text-bad">{run.error}</p>}
            <ul className="mt-4 space-y-2">
              {run.results.map((r, i) => (
                <li key={i} className={`rounded-xl border p-3 text-[14px] ${r.pass ? "border-ok/30 bg-ok-soft/40" : "border-bad/30 bg-bad-soft/40"}`}>
                  <p className="flex items-start gap-2 font-semibold">
                    <span aria-hidden className={r.pass ? "text-ok" : "text-bad"}>{r.pass ? "✓" : "✗"}</span>
                    <span className="sr-only">{r.pass ? "Passed:" : "Failed:"}</span>
                    <code className="break-all">{r.label}</code>
                  </p>
                  {!r.pass && (
                    <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 pl-6 font-mono text-[13px]">
                      <dt className="text-muted">Expected</dt><dd className="break-all">{r.expected}</dd>
                      <dt className="text-muted">Got</dt><dd className="break-all">{r.got}</dd>
                    </dl>
                  )}
                </li>
              ))}
            </ul>
            {run.logs.length > 0 && (
              <div className="mt-4">
                <h4 className="font-semibold">Console</h4>
                <pre className="mt-2 max-h-48 overflow-auto rounded-xl bg-[#0d1117] p-3 text-[13px] text-[#e6edf3]">
                  {run.logs.map((l, i) => <div key={i} className={l.level === "error" ? "text-red-300" : l.level === "warn" ? "text-amber-200" : ""}>{l.text}</div>)}
                </pre>
              </div>
            )}
            {allPassed && nextHref && <Link href={nextHref} className="btn-primary mt-4">Next challenge <Icon name="arrow" size={16} /></Link>}
          </div>
        )}
      </section>

      <section className="panel p-5" aria-labelledby="help">
        <h3 id="help" className="font-bold">Stuck?</h3>
        {hintsShown > 0 && (
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-ink/90">
            {hints.slice(0, hintsShown).map((h) => <li key={h}>{h}</li>)}
          </ol>
        )}
        <div className="mt-3 flex flex-wrap gap-3">
          {hintsShown < hints.length && (
            <button type="button" className="btn-secondary" onClick={() => setHintsShown((n) => n + 1)}>
              Show hint {hintsShown + 1} of {hints.length}
            </button>
          )}
          {!showSolution && (
            <button type="button" className="btn-secondary disabled:opacity-50" disabled={attempts === 0} onClick={() => setShowSolution(true)} title={attempts === 0 ? "Run your code at least once first" : undefined}>
              {attempts === 0 ? "Solution unlocks after your first run" : "Show solution"}
            </button>
          )}
        </div>
        {showSolution && (
          <div className="mt-4">
            <p className="text-[15px] text-muted">One way to solve it. Compare it with yours, then try writing it again from memory.</p>
            <pre className="mt-2 overflow-auto rounded-xl bg-[#0d1117] p-4 text-[14px] leading-6 text-[#e6edf3]"><code>{solution}</code></pre>
          </div>
        )}
      </section>
    </div>
  );
}
