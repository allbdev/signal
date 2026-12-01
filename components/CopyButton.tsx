"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CheckIcon, CopyIcon } from "./icons";

type Status = "idle" | "copied" | "failed";

interface Props {
  text: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
  className?: string;
  icon?: boolean;
  children?: ReactNode;
}

/** Copies text to the clipboard and announces the result to screen readers. */
export function CopyButton({ text, label, copiedLabel, failedLabel, className = "btn-mini", icon = true }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  }

  const current = status === "copied" ? copiedLabel : status === "failed" ? failedLabel : label;

  return (
    <button type="button" className={className} onClick={copy}>
      {icon && (status === "copied" ? <CheckIcon /> : <CopyIcon />)}
      <span aria-live="polite">{current}</span>
    </button>
  );
}
