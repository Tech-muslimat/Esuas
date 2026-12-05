"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { LogOut } from "lucide-react";

/**
 * Shared Quick Exit trigger + decoy cover ("Injera and Shiro: Weekend Recipes")
 * matching the landing page safety specification, including double-Escape shortcut.
 */
export function useQuickExit() {
  const [hiddenMode, setHiddenMode] = useState(false);
  const escCountRef = useRef(0);
  const escTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevTitleRef = useRef<string>("እሷስ – Learn. Stay safe. Get help.");

  const activateQuickExit = useCallback(() => {
    if (typeof document !== "undefined") {
      prevTitleRef.current = document.title;
      document.title = "Recipes";
    }
    setHiddenMode(true);
  }, []);

  const restoreFromQuickExit = useCallback(() => {
    if (typeof document !== "undefined") {
      document.title = prevTitleRef.current || "እሷስ – Learn. Stay safe. Get help.";
    }
    setHiddenMode(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        escCountRef.current += 1;
        if (escTimerRef.current) clearTimeout(escTimerRef.current);
        escTimerRef.current = setTimeout(() => {
          escCountRef.current = 0;
        }, 800);
        if (escCountRef.current >= 2) {
          escCountRef.current = 0;
          activateQuickExit();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (escTimerRef.current) clearTimeout(escTimerRef.current);
    };
  }, [activateQuickExit]);

  return { hiddenMode, activateQuickExit, restoreFromQuickExit };
}

export function QuickExitButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Quick exit"
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#b3261e] bg-[#b3261e] px-3.5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
    >
      <LogOut className="h-4 w-4" />
      <span>Quick exit</span>
    </button>
  );
}

export function QuickExitOverlay({
  visible,
  onRestore,
}: {
  visible: boolean;
  onRestore: () => void;
}) {
  if (!visible) return null;

  return (
    <div
      id="cover"
      role="dialog"
      aria-label="Injera and Shiro: Weekend Recipes"
      className="fixed inset-0 z-[999] overflow-auto bg-white p-6 font-serif text-[#222]"
    >
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold">Injera and Shiro: Weekend Recipes</h1>
        <p className="text-base leading-relaxed">
          Teff flour, water and a pinch of salt. Let the batter rest for three days, then cook on
          a hot mitad.
        </p>
        <p className="text-sm">
          <button
            type="button"
            onClick={onRestore}
            className="text-[#7a2e7e] underline hover:opacity-80"
          >
            Return
          </button>
        </p>
      </div>
    </div>
  );
}
