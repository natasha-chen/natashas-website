"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="w-fit rounded-full bg-matcha-light px-5 py-3 font-mono text-sm text-ink transition hover:bg-foam"
    >
      {copied ? "copied ✓" : "copy email"}
    </button>
  );
}
