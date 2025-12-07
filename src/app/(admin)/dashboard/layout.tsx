import type { ReactNode } from "react";

// CONCEPT: Parallel Routes
// The layout accepts the standard 'children' prop plus our named slots
// (@analytics, @feed, @modal) automatically as props.
export default function DashboardLayout({
  children,
  analytics,
  feed,
  modal,
}: {
  children: ReactNode;
  analytics: ReactNode;
  feed: ReactNode;
  modal: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <nav className="border-b border-stone-800 p-4 flex justify-between items-center bg-stone-900/50 backdrop-blur">
        <span className="font-bold text-xl">GalleryAdmin</span>
        <div className="text-xs text-stone-500">Parallel Routes Active</div>
      </nav>

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* The main page content (if any) */}
        {children}

        {/* The Grid Layout for Parallel Routes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Slot 1: Analytics (Slow Loading) */}
          <div className="lg:col-span-2">{analytics}</div>

          {/* Slot 2: Feed (Fast Loading) */}
          <div className="lg:col-span-1">{feed}</div>
        </div>
      </div>

      {/* Slot 3: Modal (Interceptor) */}
      {/* This renders null by default, or the modal when intercepted */}
      {modal}
    </div>
  );
}
