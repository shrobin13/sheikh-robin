"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="cursor-pointer rounded border-2 border-dashed border-[#4A2C1A]/60 bg-transparent px-4 py-2.5 font-mono text-xs font-semibold text-[#5C3A21] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#B84A32] hover:text-[#B84A32] active:translate-x-[2px] active:translate-y-[2px]"
    >
      {copied ? "Copied Email!" : email}
    </button>
  );
}
