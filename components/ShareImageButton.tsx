"use client";

import type { ReactNode } from "react";

interface Props {
  imageUrl: string;
  filename: string;
  shareTitle: string;
  className?: string;
  children: ReactNode;
}

/**
 * Shares a generated card image through the native share sheet when the
 * browser supports sharing files (mostly phones), and downloads it otherwise.
 */
export function ShareImageButton({ imageUrl, filename, shareTitle, className = "btn-mini", children }: Props) {
  async function share() {
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const file = new File([blob], filename, { type: blob.type || "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: shareTitle });
        return;
      }
      const url = URL.createObjectURL(blob);
      download(url, filename);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return; // share sheet dismissed
      download(imageUrl, filename);
    }
  }

  return (
    <button type="button" className={className} onClick={share}>
      {children}
    </button>
  );
}

function download(href: string, filename: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}
