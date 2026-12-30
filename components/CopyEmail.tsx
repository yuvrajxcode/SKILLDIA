"use client";

import { useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "error";

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

/**
 * Fallback for browsers where the Clipboard API is blocked or missing.
 * Returns true only when the legacy copy command reports success.
 */
function legacyCopy(text: string): boolean {
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const announce = (next: CopyStatus) => {
    setStatus(next);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2600);
  };

  const handleCopy = async () => {
    try {
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(email);
        announce("copied");
        return;
      }
    } catch {
      // Clipboard permission or availability failed. Try the fallback below.
    }

    if (legacyCopy(email)) {
      buttonRef.current?.focus();
      announce("copied");
      return;
    }

    buttonRef.current?.focus();
    announce("error");
  };

  const copied = status === "copied";

  return (
    <div className="copy-email">
      <button
        ref={buttonRef}
        type="button"
        className={`copy-email__btn${copied ? " is-copied" : ""}`}
        onClick={handleCopy}
        aria-label={
          copied ? "Email address copied" : `Copy email address ${email}`
        }
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span>{copied ? "Copied" : "Copy email"}</span>
      </button>
      <p
        className="copy-email__status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {copied
          ? "Email address copied to clipboard."
          : status === "error"
            ? "Could not copy automatically. Select the email address above and copy it manually."
            : ""}
      </p>
    </div>
  );
}
