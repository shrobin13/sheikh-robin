"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { MotionProvider } from "./MotionProvider";

const AdminAuthModal = dynamic(
  () =>
    import("@/components/modals/AdminAuthModal").then(
      (mod) => mod.AdminAuthModal,
    ),
  { ssr: false },
);

interface AdminContextValue {
  isAdmin: boolean;
  openAuthModal: () => void;
  logout: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const checkSession = () => {
      fetch("/api/auth/login")
        .then((res) => res.json())
        .then((data: { authenticated?: boolean }) => {
          if (active && typeof data.authenticated === "boolean") {
            setIsAdmin(data.authenticated);
          }
        })
        .catch(() => {
          // Ignore session check failure
        });
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(checkSession, { timeout: 2000 });
      return () => {
        active = false;
        window.cancelIdleCallback(idleId);
      };
    }

    const timerId = window.setTimeout(checkSession, 1200);
    return () => {
      active = false;
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === "l"
      ) {
        event.preventDefault();
        setIsAuthModalOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openAuthModal = useCallback(() => {
    setIsAuthModalOpen(true);
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/login", { method: "DELETE" });
      setIsAdmin(false);
    } catch {
      // Ignore logout network error
    }
  }, []);

  return (
    <MotionProvider>
      <AdminContext.Provider value={{ isAdmin, openAuthModal, logout }}>
        {children}
        {isAuthModalOpen && (
          <AdminAuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            onSuccess={() => setIsAdmin(true)}
          />
        )}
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
