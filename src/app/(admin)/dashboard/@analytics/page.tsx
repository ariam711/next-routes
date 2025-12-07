import { getAnalytics } from "@lib/data";

// CONCEPT: Route Segment Config
// Analytics data changes often, so we force dynamic rendering (no caching)
export const dynamic = "force-dynamic";

export default async function AnalyticsSlot() {
  const data = await getAnalytics(); // Takes 3 seconds

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 h-full">
      <h3 className="text-stone-400 text-sm font-medium uppercase tracking-wider mb-4">
        Real-time Analytics
      </h3>
      <div className="grid grid-cols-3 gap-4">
        <StatCard
          label="Total Views"
          value={data.totalViews.toLocaleString()}
          color="text-emerald-400"
        />
        <StatCard
          label="Active Users"
          value={data.activeUsers.toString()}
          color="text-blue-400"
        />
        <StatCard
          label="Revenue"
          value={`$${data.revenue.toLocaleString()}`}
          color="text-purple-400"
        />
      </div>
      <div className="mt-8 h-32 bg-stone-800/50 rounded flex items-center justify-center border border-dashed border-stone-700">
        <span className="text-xs text-stone-500">
          [Complex Chart Placeholder]
        </span>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-stone-950 p-4 rounded-lg">
      <div className="text-stone-500 text-xs mb-1">{label}</div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
    </div>
  );
}
