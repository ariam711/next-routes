import { Modal } from "@cmp/modal";
import { ShareButton } from "@cmp/share-button";
import { getArtById } from "@lib/data";
import Image from "next/image";

// CONCEPT: Intercepting Routes
// This component renders ONLY when navigating to /art/[id]
// from within the sibling context (Dashboard).
export default async function InterceptedArtPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const art = await getArtById(id);

  if (!art) return null;

  return (
    <Modal>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-64 md:h-auto bg-stone-200">
          <Image
            src={art.imageUrl}
            alt={art.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw" // Responsive sizing guide
            unoptimized // The requested resource has type "image/svg+xml" but dangerouslyAllowSVG is disabled. Consider adding the "unoptimized" property to the <Image>.
          />
          <div className="absolute top-4 left-4 z-10">
            <ShareButton id={art.id} />
          </div>
        </div>
        <div className="p-6 flex flex-col justify-center relative">
          <h2 className="text-2xl font-bold text-stone-900 mb-2">
            {art.title}
          </h2>
          <p className="text-stone-500 mb-6">by {art.artist}</p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-stone-100 p-3 rounded">
              <span className="block text-stone-400 text-xs uppercase">
                Views
              </span>
              <span className="font-mono text-lg font-bold">{art.views}</span>
            </div>
          </div>

          <div className="mt-6 p-3 bg-emerald-50 text-emerald-800 text-xs rounded border border-emerald-200 leading-relaxed">
            <strong>Interceptor Active:</strong> You are seeing this in a modal
            via a Parallel Route. The URL is <code>/art/{id}</code> but you are
            still in the <code>/dashboard</code> context. Use the share button
            to get the direct link.
          </div>
        </div>
      </div>
    </Modal>
  );
}
