"use client";

import { useId, useRef, useState } from "react";

/**
 * A light code editor: a textarea with line numbers, Tab to indent, Enter keeps the
 * indent and Ctrl/Cmd + Enter to run. Press Esc, then Tab, to move focus out of it.
 * No editor library, so nothing heavy ships to the browser.
 */
export function CodeEditor({
  value,
  onChange,
  onRun,
  label,
  language,
  minRows = 14,
}: {
  value: string;
  onChange: (v: string) => void;
  onRun?: () => void;
  label: string;
  language: string;
  minRows?: number;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [tabMovesFocus, setTabMovesFocus] = useState(false);
  const hintId = useId();
  const lines = Math.max(value.split("\n").length, minRows);

  // Edits go through setRangeText-like logic, then the caret is restored after React re-renders.
  function edit(insert: string, start: number, end: number, caret: number) {
    const next = value.slice(0, start) + insert + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => ref.current?.setSelectionRange(caret, caret));
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget;
    const { selectionStart: s, selectionEnd: end } = el;
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onRun?.();
      return;
    }
    if (e.key === "Escape") {
      setTabMovesFocus(true);
      return;
    }
    if (e.key === "Tab" && !tabMovesFocus) {
      e.preventDefault();
      const lineStart = value.lastIndexOf("\n", s - 1) + 1;
      if (e.shiftKey) {
        const remove = value.slice(lineStart, lineStart + 2).match(/^ {1,2}/)?.[0].length ?? 0;
        if (remove) edit("", lineStart, lineStart + remove, Math.max(lineStart, s - remove));
      } else {
        edit("  ", s, end, s + 2);
      }
      return;
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const lineStart = value.lastIndexOf("\n", s - 1) + 1;
      const indent = value.slice(lineStart, s).match(/^\s*/)?.[0] ?? "";
      const extra = /[{[(]\s*$/.test(value.slice(lineStart, s)) ? "  " : "";
      edit(`\n${indent}${extra}`, s, end, s + 1 + indent.length + extra.length);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-[#0d1117] text-[#e6edf3]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[13px] text-white/60">
        <span className="font-semibold uppercase tracking-wide">{language}</span>
        <span id={hintId} className="hidden sm:inline">Ctrl + Enter to run · Esc then Tab to leave</span>
      </div>
      <div className="flex max-h-[32rem] overflow-auto font-mono text-[14px] leading-6">
        <div aria-hidden className="select-none border-r border-white/10 px-3 py-3 text-right text-white/30">
          {Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => setTabMovesFocus(false)}
          aria-label={label}
          aria-describedby={hintId}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          rows={lines}
          className="block min-w-0 flex-1 resize-none bg-transparent px-4 py-3 caret-white outline-none [tab-size:2]"
        />
      </div>
    </div>
  );
}
