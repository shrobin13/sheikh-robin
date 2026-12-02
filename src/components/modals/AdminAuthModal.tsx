"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { CowboyBootIcon } from "@/components/icons/WesternIcons";

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function AdminAuthModal({
  isOpen,
  onClose,
  onSuccess,
}: AdminAuthModalProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json()) as {
        authenticated?: boolean;
        error?: string;
      };

      if (!response.ok || !data.authenticated) {
        setError(data.error || "Authentication failed.");
        return;
      }

      setPassword("");
      onSuccess();
      onClose();
    } catch {
      setError("Network error while verifying passphrase.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B120C]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Sheriff Login"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] p-6 shadow-[6px_6px_0px_#4A2C1A]"
          >
            <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-[#4A2C1A]/25 pb-3">
              <div className="flex items-center gap-2 text-[#B84A32]">
                <CowboyBootIcon className="h-5 w-5" />
                <h2 className="font-western-display text-lg text-[#2F1B10]">
                  Sheriff Login
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded border border-[#4A2C1A]/40 bg-[#EFE3C8] px-2 py-0.5 font-mono text-xs font-bold text-[#4A2C1A] hover:bg-[#E4D2AF]"
              >
                ESC
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="sheriff-passphrase"
                  className="font-western-serif mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]"
                >
                  Admin Passphrase
                </label>
                <input
                  id="sheriff-passphrase"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter passphrase..."
                  autoFocus
                  required
                  className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 font-mono text-sm text-[#2F1B10] outline-none focus:border-[#B84A32]"
                />
              </div>

              {error && (
                <p className="rounded border border-[#B84A32] bg-[#B84A32]/10 px-3 py-2 font-mono text-xs font-semibold text-[#9A3B26]">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-western-serif cursor-pointer rounded border-2 border-[#4A2C1A]/40 bg-[#EFE3C8] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4A2C1A] hover:bg-[#E4D2AF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="font-western-serif cursor-pointer rounded border-2 border-[#4A2C1A] bg-[#B84A32] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FAF2E1] shadow-[3px_3px_0px_#4A2C1A] transition hover:bg-[#9E3C27] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-60"
                >
                  {submitting ? "Verifying..." : "Unlock Ledger"}
                </button>
              </div>
            </form>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
