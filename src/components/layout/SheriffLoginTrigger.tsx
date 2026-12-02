"use client";

import { useAdmin } from "@/components/providers/AdminProvider";

export function SheriffLoginTrigger() {
  const { isAdmin, openAuthModal, logout } = useAdmin();

  if (isAdmin) {
    return (
      <button
        type="button"
        onClick={() => void logout()}
        className="cursor-pointer font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84A32] underline decoration-[#B84A32]/50 underline-offset-4 transition hover:text-[#7E2D1C]"
      >
        Sheriff Mode Active · Sign Out
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openAuthModal}
      title="Shortcut: Ctrl+Shift+L"
      className="cursor-pointer font-mono text-[11px] font-semibold text-[#5C3A21] underline decoration-dashed underline-offset-4 transition hover:text-[#9A3B26]"
    >
      Sheriff Login
    </button>
  );
}
