export default function FeedLoading() {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 h-full animate-pulse">
      <div className="h-4 w-32 bg-stone-800 rounded mb-6"></div>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-stone-800 rounded"></div>
        ))}
      </div>
    </div>
  );
}
