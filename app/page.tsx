import { getProducts } from "@/lib/shopify/api";
import { siteConfig } from "@/content/config";
import { HeroBlock } from "@/components/home/HeroBlock";
import { ProductCarouselBlock } from "@/components/home/ProductCarouselBlock";
import { ManifestoBlock } from "@/components/home/ManifestoBlock";
import { MakingOfBlock } from "@/components/home/MakingOfBlock";
export default async function HomePage() {
  const { products } = await getProducts(5);
  const nodes = products?.nodes ?? [];
  const carouselProducts = [nodes[1], nodes[0], nodes[2], nodes[3], nodes[4]].filter(Boolean);

  return (
    <div className="relative">
      <HeroBlock />

      <ProductCarouselBlock products={carouselProducts} />

      <ManifestoBlock text={siteConfig.manifesto} />

      <MakingOfBlock />

      {/* Footer is rendered by app/layout.tsx */}
    </div>
  );
}
