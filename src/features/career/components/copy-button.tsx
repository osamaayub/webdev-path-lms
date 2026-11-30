"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the text is still selectable on the page.
    }
  }
  return (
    <button type="button" onClick={copy} className="btn-secondary !px-3 !py-1.5 text-[14px]" aria-live="polite">
      <Icon name={copied ? "check" : "copy"} size={15} /> {copied ? "Copied" : label}
    </button>
  );
}
