// This shows IMMEDIATELY while the 3-second data fetch happens
export default function AnalyticsLoading() {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 h-full animate-pulse">
      <div className="h-4 w-32 bg-stone-800 rounded mb-6"></div>
      <div className="grid grid-cols-3 gap-4">
        <div className="h-24 bg-stone-800 rounded"></div>
        <div className="h-24 bg-stone-800 rounded"></div>
        <div className="h-24 bg-stone-800 rounded"></div>
      </div>
    </div>
  );
}
