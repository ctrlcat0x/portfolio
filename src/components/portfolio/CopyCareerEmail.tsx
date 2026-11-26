"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { portfolioEmail } from "./profile";

export function CopyCareerEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;

    const timeout = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioEmail);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        aria-label="Copy email address"
        className="flex w-20 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 border-l border-dashed border-white/40 text-xs font-semibold hover:bg-white/10 focus-visible:-outline-offset-4! focus-visible:outline-white!"
      >
        <Icon name={status === "copied" ? "copied" : "copy"} size={17} />
        {status === "copied"
          ? "Copied"
          : status === "failed"
            ? "Try again"
            : "Copy"}
      </button>
      <output className="sr-only">
        {status === "copied"
          ? "Email address copied."
          : status === "failed"
            ? "Could not copy the email address."
            : ""}
      </output>
    </>
  );
}
