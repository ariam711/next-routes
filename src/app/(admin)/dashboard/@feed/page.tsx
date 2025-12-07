import { getArtFeed } from "@lib/data";
import Image from "next/image";
import Link from "next/link";

export default async function FeedSlot() {
  const artPieces = await getArtFeed(); // Fast (0.5s)

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 h-full flex flex-col">
      <h3 className="text-stone-400 text-sm font-medium uppercase tracking-wider mb-4">
        Latest Uploads
      </h3>
      <div className="space-y-3 overflow-y-auto flex-1">
        {artPieces.map((art) => (
          <Link
            key={art.id}
            href={`/art/${art.id}`}
            scroll={false} // UX: Don't scroll to top on modal open
            className="block group bg-stone-950 p-3 rounded-lg hover:bg-stone-800 transition-colors border border-transparent hover:border-stone-700"
          >
            <div className="flex items-center gap-3">
              {/* Parent needs relative position and fixed size for 'fill' to work */}
              <div className="relative w-10 h-10 bg-stone-800 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={art.imageUrl}
                  alt={art.title} // Always use descriptive alt text
                  fill
                  sizes="40px" // Performance: Tells browser this image is tiny
                  className="object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                  unoptimized // The requested resource has type "image/svg+xml" but dangerouslyAllowSVG is disabled. Consider adding the "unoptimized" property to the <Image>.
                />
              </div>
              <div>
                <div className="font-medium text-stone-200 group-hover:text-emerald-400 transition-colors">
                  {art.title}
                </div>
                <div className="text-xs text-stone-500">{art.artist}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
