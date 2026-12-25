"use client";
import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("copy");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setLabel("✓ Copied!"); dispatchEvent(new CustomEvent("site:run", { detail: "clipboard.write" })); } catch { setLabel("failed"); }
    setTimeout(() => setLabel("copy"), 1500);
  };
  return <button className={`copy${label.startsWith("✓") ? " is-copied" : ""}`} onClick={copy} aria-live="polite" aria-label={label === "copy" ? "Copy email address" : label.replace("✓ ", "")}>{label}</button>;
}
