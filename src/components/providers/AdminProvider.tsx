"use client";

import { createContext, useContext } from "react";
import { MotionProvider } from "./MotionProvider";

interface AdminContextValue {
  isAdmin: boolean;
  openAuthModal: () => void;
  logout: () => Promise<void>;
}

const DISABLED_ADMIN_CONTEXT: AdminContextValue = {
  isAdmin: false,
  openAuthModal: () => {},
  logout: async () => {},
};

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <AdminContext.Provider value={DISABLED_ADMIN_CONTEXT}>
        {children}
      </AdminContext.Provider>
    </MotionProvider>
  );
}

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return ctx;
}
