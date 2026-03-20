import type { ProductCard, Product, CollectionWithProducts } from "./queries";

// Mock data for development when Shopify is not configured
export const mockProducts: ProductCard[] = [
  {
    id: "gid://shopify/Product/1",
    handle: "flavor-limon",
    title: "Flavor Limon",
    priceRange: { minVariantPrice: { amount: "12.00", currencyCode: "USD" } },
    featuredImage: {
      url: "/packshot.png",
      altText: "Flavor Limon cigar",
      width: 600,
      height: 750,
    },
    metafields: [
      { key: "short_descriptor", value: "A refined Italian tradition." },
      { key: "flavour_notes", value: "Citrus peel, toasted almond, honey" },
      { key: "aroma_notes", value: "Earthy, woody, refined" },
      { key: "body_strength", value: "Medium" },
      { key: "vitola", value: "Corona" },
      { key: "burn_time", value: "45–55 min" },
      { key: "origin", value: "Tuscany, Italy" },
      { key: "wrapper", value: "Italian Kentucky" },
      { key: "binder", value: "Italian" },
      { key: "filler", value: "Multi-region blend" },
    ],
  },
  {
    id: "gid://shopify/Product/2",
    handle: "venezia-reserve",
    title: "Venezia Reserve",
    priceRange: { minVariantPrice: { amount: "18.00", currencyCode: "USD" } },
    featuredImage: {
      url: "/packshot.png",
      altText: "Venezia Reserve cigar",
      width: 600,
      height: 750,
    },
    metafields: [
      { key: "short_descriptor", value: "Limited chapter release." },
      { key: "aroma_notes", value: "Vibrant, floral, smoky" },
      { key: "body_strength", value: "Full" },
      { key: "vitola", value: "Robusto" },
      { key: "burn_time", value: "55–65 min" },
      { key: "origin", value: "Veneto, Italy" },
      { key: "wrapper", value: "Maduro" },
      { key: "binder", value: "Nicaraguan" },
      { key: "filler", value: "Nicaragua / Dominican" },
    ],
  },
  {
    id: "gid://shopify/Product/3",
    handle: "chapter-i-signature",
    title: "Chapter I — Signature",
    priceRange: { minVariantPrice: { amount: "24.00", currencyCode: "USD" } },
    featuredImage: {
      url: "/packshot.png",
      altText: "Chapter I Signature cigar",
      width: 600,
      height: 750,
    },
    metafields: [
      { key: "short_descriptor", value: "The first chapter of our story." },
      { key: "aroma_notes", value: "Spicy, warm, complex" },
      { key: "body_strength", value: "Medium-Full" },
    ],
  },
  {
    id: "gid://shopify/Product/4",
    handle: "roma-toscano",
    title: "Roma Toscano",
    priceRange: { minVariantPrice: { amount: "14.00", currencyCode: "USD" } },
    featuredImage: {
      url: "/packshot.png",
      altText: "Roma Toscano cigar",
      width: 600,
      height: 750,
    },
    metafields: [
      { key: "short_descriptor", value: "Roman elegance in every draw." },
      { key: "aroma_notes", value: "Smooth, woody, sweet" },
      { key: "body_strength", value: "Medium" },
      { key: "vitola", value: "Petit Corona" },
      { key: "burn_time", value: "35–45 min" },
      { key: "origin", value: "Lazio, Italy" },
      { key: "wrapper", value: "Candela" },
      { key: "binder", value: "Italian" },
      { key: "filler", value: "Brazilian / Italian" },
    ],
  },
  {
    id: "gid://shopify/Product/5",
    handle: "toscano-classico-extra",
    title: "Toscano Classico Extra",
    priceRange: { minVariantPrice: { amount: "16.00", currencyCode: "USD" } },
    featuredImage: {
      url: "/packshot.png",
      altText: "Toscano Classico Extra cigar",
      width: 600,
      height: 750,
    },
    metafields: [
      { key: "short_descriptor", value: "Extended format for longer moments." },
      { key: "aroma_notes", value: "Rich, earthy, robust" },
      { key: "body_strength", value: "Full" },
      { key: "vitola", value: "Churchill" },
      { key: "burn_time", value: "75–90 min" },
      { key: "origin", value: "Tuscany, Italy" },
      { key: "wrapper", value: "Oscuro" },
      { key: "binder", value: "Mexican" },
      { key: "filler", value: "Nicaragua / Peru" },
    ],
  },
];

export const mockProductDetail: Product = {
  ...mockProducts[0],
  description:
    "A refined Italian tradition, crafted for those who appreciate the finer moments. Rooted in heritage and shaped by time, each detail reflects a commitment to ritual, material, and quiet excellence. An object not just to own, but to experience.",
  descriptionHtml:
    "<p>A refined Italian tradition, crafted for those who appreciate the finer moments.</p><p>Rooted in heritage and shaped by time, each detail reflects a commitment to ritual, material, and quiet excellence. An object not just to own, but to experience.</p>",
  images: {
    nodes: [
      {
        url: "/packshot.png",
        altText: "Flavor Limon cigar",
        width: 1200,
        height: 1500,
      },
    ],
  },
  variants: {
    nodes: [
      {
        id: "gid://shopify/ProductVariant/1",
        title: "Single",
        availableForSale: true,
        price: { amount: "12.00", currencyCode: "USD" },
        selectedOptions: [{ name: "Format", value: "Single" }],
      },
    ],
  },
  metafields: [
    { key: "aroma_notes", value: "Leather, cedar, subtle spice", namespace: "custom" },
    { key: "body_strength", value: "Medium", namespace: "custom" },
    { key: "vitola", value: "Toscano", namespace: "custom" },
    { key: "wrapper", value: "Ecuadorian Sumatra", namespace: "custom" },
    { key: "binder", value: "Nicaraguan", namespace: "custom" },
    { key: "filler", value: "Dominican, Nicaraguan", namespace: "custom" },
    { key: "origin", value: "Italy", namespace: "custom" },
    { key: "chapter", value: "Chapter I", namespace: "custom" },
    { key: "burn_time", value: "45–60 minutes", namespace: "custom" },
    {
      key: "ritual_notes",
      value: "Best enjoyed after a meal, with espresso or a delicate digestif.",
      namespace: "custom",
    },
    {
      key: "storage_advice",
      value: "Store at 65–70% humidity, 18–21°C.",
      namespace: "custom",
    },
  ],
};

export const mockCollections: CollectionWithProducts[] = [
  {
    id: "gid://shopify/Collection/1",
    handle: "chapter-i",
    title: "Chapter I",
    description: "The inaugural chapter of Miracolo. A collection that established our house style.",
    image: {
      url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1600&h=900&fit=crop",
      altText: "Chapter I",
      width: 1600,
      height: 900,
    },
    products: { nodes: mockProducts },
  },
  {
    id: "gid://shopify/Collection/2",
    handle: "all",
    title: "All Products",
    description: "Explore the full catalogue.",
    image: null,
    products: { nodes: mockProducts },
  },
];
