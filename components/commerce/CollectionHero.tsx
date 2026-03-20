import Image from "next/image";
import type { CollectionWithProducts } from "@/lib/shopify/queries";

export function CollectionHero({ collection }: { collection: CollectionWithProducts }) {
  return (
    <div className="border-b border-gold/30 pb-12">
      {collection.image && (
        <div className="relative aspect-video w-full overflow-hidden rounded-[4px]">
          <Image
            src={collection.image.url}
            alt={collection.image.altText ?? collection.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      )}
      <div className="mx-auto max-w-2xl px-6 pt-8 text-center lg:px-8">
        <h1 className="font-sans text-3xl tracking-[0.15em] text-foreground md:text-4xl">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="mt-4 text-xs uppercase tracking-widest text-foreground-muted">{collection.description}</p>
        )}
      </div>
    </div>
  );
}
