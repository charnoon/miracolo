import Image from "next/image";

export function HeroBlock() {
  return (
    <section className="relative -mt-24 flex min-h-[100vh] flex-col items-center justify-center px-6 pt-24 md:-mt-32 md:pt-32 lg:-mt-36 lg:pt-36">
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          unoptimized
        />
      </div>
    </section>
  );
}
