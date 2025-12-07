import Link from "next/link";

export default function MarketingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-900 text-white p-8">
      <h1 className="text-5xl font-bold tracking-tighter mb-6">
        ArtGallery <span className="text-emerald-400">Admin</span>
      </h1>
      <p className="text-xl text-stone-400 mb-8 max-w-lg text-center">
        Demonstrating Next.js 16 advanced routing patterns including Parallel
        Routes, Interceptors, and Dynamic Segments.
      </p>
      <Link
        href="/dashboard"
        className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-full transition-all"
      >
        Enter Dashboard
      </Link>
    </main>
  );
}
