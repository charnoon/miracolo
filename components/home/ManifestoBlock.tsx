import Image from "next/image";

interface ManifestoBlockProps {
  text: string;
  /** If set, shows a two-column layout with image (left) and text (right). */
  imageUrl?: string | null;
  imageAlt?: string;
}

/** Large all-caps Bembo — manifesto / editorial pull quote */
const MANIFESTO_TYPE =
  "font-bembo text-2xl font-normal uppercase leading-[1.15] tracking-[0.055em] text-foreground md:text-3xl md:tracking-[0.06em] lg:text-[clamp(1.75rem,3.5vw,2.5rem)] lg:leading-[1.12] lg:tracking-[0.065em]";

export function ManifestoBlock({
  text,
  imageUrl,
  imageAlt = "Miracolo",
}: ManifestoBlockProps) {
  if (!imageUrl) {
    return (
      <section className="relative z-10 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className={MANIFESTO_TYPE}>{text}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative z-10 grid grid-cols-1 gap-0 md:grid-cols-2">
      <div className="relative aspect-video overflow-hidden rounded-[4px] md:aspect-[4/5]">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-col items-center justify-center px-8 py-16 text-center md:px-12 md:py-24">
        <p className={`max-w-5xl ${MANIFESTO_TYPE}`}>{text}</p>
      </div>
    </section>
  );
}
