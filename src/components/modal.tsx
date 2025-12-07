"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect } from "react";

export function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();

  const onDismiss = useCallback(() => {
    router.back();
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onDismiss]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* COMPONENT 1: THE BACKDROP
        We use a real <button> here. This satisfies Biome because it IS a button.
        It covers the whole screen (fixed inset-0).
      */}
      <button
        type="button"
        className="fixed inset-0 w-full h-full bg-black/80 backdrop-blur-sm cursor-default"
        onClick={onDismiss}
        aria-label="Close modal"
      />

      {/* COMPONENT 2: THE CONTENT
        This is a sibling to the backdrop, not a child.
        We use 'relative z-10' to ensure it sits ON TOP of the backdrop button.
        Clicking inside here won't trigger the backdrop's onClick.
      */}
      <div className="relative z-10 w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-4 right-4 z-20 p-2 bg-white/50 hover:bg-white rounded-full transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <title>Close</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}
