"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { buildPlaygroundDocument, newToken, type LogLine, type PlaygroundFiles, type SandboxMessage } from "../sandbox";
import { templates } from "../templates";
import { useMounted } from "../use-mounted";
import { CodeEditor } from "./code-editor";

const STORAGE_KEY = "wdp:playground";
const tabs = [
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "js", label: "JavaScript" },
] as const;
type Tab = (typeof tabs)[number]["id"];

function loadSaved(): PlaygroundFiles | null {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (v && typeof v === "object" && "html" in v && "css" in v && "js" in v) return v as PlaygroundFiles;
  } catch {
    // Ignore broken or blocked storage.
  }
  return null;
}

/** HTML, CSS and JavaScript editors with a live, sandboxed preview and a console. */
export function Playground() {
  // The saved code lives in localStorage, so the editor renders in the browser only.
  if (!useMounted()) return <div className="panel grid h-[34rem] place-items-center text-muted">Loading the playground...</div>;
  return <PlaygroundEditor />;
}

function PlaygroundEditor() {
  const [initial] = useState(() => loadSaved() ?? templates[0].files);
  const [files, setFiles] = useState<PlaygroundFiles>(initial);
  const [tab, setTab] = useState<Tab>("html");
  const [auto, setAuto] = useState(true);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [doc, setDoc] = useState(() => {
    const token = newToken();
    return { token, html: buildPlaygroundDocument(initial, token) };
  });
  const frame = useRef<HTMLIFrameElement>(null);

  function run(next: PlaygroundFiles = files) {
    const token = newToken();
    setLogs([]);
    setDoc({ token, html: buildPlaygroundDocument(next, token) });
  }

  // Auto-run and save shortly after typing stops.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
      } catch {
        // Storage full or blocked.
      }
      if (auto) run(files);
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run is recreated each render
  }, [files, auto]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const data = e.data as (SandboxMessage & { __wdp?: string }) | undefined;
      if (e.source !== frame.current?.contentWindow || data?.__wdp !== doc.token || data.kind !== "log") return;
      setLogs((l) => (l.length >= 300 ? l : [...l, data.line]));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [doc.token]);

  function loadTemplate(id: string) {
    const t = templates.find((x) => x.id === id);
    if (!t) return;
    if (!window.confirm(`Replace your code with the "${t.label}" starter?`)) return;
    setFiles(t.files);
    run(t.files);
  }

  function download() {
    const html = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>My page</title>\n<style>\n${files.css}</style>\n</head>\n<body>\n${files.html}\n<script>\n${files.js}</script>\n</body>\n</html>\n`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="panel flex flex-wrap items-center gap-3 p-3">
        <label className="flex items-center gap-2 text-[15px]">
          <span className="font-semibold">Starter</span>
          <select className="rounded-lg border border-rule bg-card-2 px-3 py-2" value="" onChange={(e) => loadTemplate(e.target.value)}>
            <option value="" disabled>Choose a starter...</option>
            {templates.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-[15px]">
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} className="h-4 w-4 accent-[var(--brand)]" />
          Run as I type
        </label>
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" className="btn-primary !py-2" onClick={() => run()}><Icon name="play" size={16} /> Run</button>
          <button type="button" className="btn-secondary !py-2" onClick={download}><Icon name="upload" size={16} className="rotate-180" /> Download</button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div>
          <div role="tablist" aria-label="Files" className="mb-2 flex gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls="editor-panel"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-4 py-2 text-[15px] font-semibold ${tab === t.id ? "bg-brand-soft text-brand" : "text-muted hover:bg-card-2"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div id="editor-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
            <CodeEditor
              key={tab}
              value={files[tab]}
              onChange={(v) => setFiles((f) => ({ ...f, [tab]: v }))}
              onRun={() => run()}
              label={`${tabs.find((t) => t.id === tab)?.label} code`}
              language={tabs.find((t) => t.id === tab)?.label ?? ""}
              minRows={20}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-rule bg-white">
            <div className="flex items-center gap-2 border-b border-rule bg-card-2 px-4 py-2 text-[13px] text-muted">
              <span aria-hidden className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-400" /><i className="h-2.5 w-2.5 rounded-full bg-amber-400" /><i className="h-2.5 w-2.5 rounded-full bg-green-400" /></span>
              Preview
            </div>
            {/* Opaque-origin sandbox: the page can run scripts and submit forms, but can't touch this site. */}
            <iframe ref={frame} key={doc.token} srcDoc={doc.html} sandbox="allow-scripts allow-forms allow-modals" title="Live preview" className="h-[26rem] w-full bg-white" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-rule bg-[#0d1117] text-[#e6edf3]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[13px] text-white/60">
              <span className="font-semibold uppercase tracking-wide">Console</span>
              <button type="button" onClick={() => setLogs([])} className="rounded px-2 py-0.5 hover:bg-white/10">Clear</button>
            </div>
            <pre aria-live="polite" className="h-40 overflow-auto p-3 font-mono text-[13px] leading-5">
              {logs.length === 0 ? <span className="text-white/40">console.log output shows up here</span> : logs.map((l, i) => <div key={i} className={l.level === "error" ? "text-red-300" : l.level === "warn" ? "text-amber-200" : ""}>{l.level === "error" ? "✗ " : "› "}{l.text}</div>)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
