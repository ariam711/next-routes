import { getAllArtIds, getArtById } from "@lib/data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// CONCEPT: Route Segment Config
// We force this to be static for performance (ISR/SSG)
export const dynamic = "force-static";
export const revalidate = 3600; // Revalidate every hour

// CONCEPT: Dynamic Segments (SSG)
// This tells Next.js which paths to build at build time.
export async function generateStaticParams() {
  return getAllArtIds();
}

// NOTE: In Next.js 15/16, params is a Promise
export default async function ArtDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const art = await getArtById(id);

  if (!art) notFound();

  return (
    <div className="min-h-screen bg-stone-100 p-10 flex flex-col items-center">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden">
        {/* Hero Image Container */}
        <div className="relative h-96 bg-gray-200">
          <Image
            src={art.imageUrl}
            alt={art.title}
            fill
            className="object-cover"
            priority // <--- CRITICAL for LCP (Largest Contentful Paint)
            sizes="(max-width: 1024px) 100vw, 800px"
            unoptimized // The requested resource has type "image/svg+xml" but dangerouslyAllowSVG is disabled. Consider adding the "unoptimized" property to the <Image>.
          />
        </div>
        <div className="p-8">
          <div className="flex justify-between items-baseline mb-4">
            <h1 className="text-4xl font-bold text-stone-900">{art.title}</h1>
            <span className="text-emerald-600 font-mono text-xl">
              {art.views} views
            </span>
          </div>
          <p className="text-2xl text-stone-500 mb-8">by {art.artist}</p>

          <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
            <strong>Concept Note:</strong> You are viewing the{" "}
            <code>Dynamic Segment</code> directly. This is a standalone page,
            not intercepted.
          </div>

          <div className="mt-8">
            <Link href="/dashboard" className="text-blue-600 hover:underline">
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
