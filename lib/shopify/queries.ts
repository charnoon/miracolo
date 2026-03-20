import { shopifyFetch } from "./client";

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    descriptionHtml
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      url
      altText
      width
      height
    }
    images(first: 6) {
      nodes {
        url
        altText
        width
        height
      }
    }
    variants(first: 10) {
      nodes {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
        selectedOptions {
          name
          value
        }
      }
    }
    metafields(identifiers: [
      {namespace: "custom", key: "short_descriptor"},
      {namespace: "custom", key: "flavour_notes"},
      {namespace: "custom", key: "aroma_notes"},
      {namespace: "custom", key: "body_strength"},
      {namespace: "custom", key: "vitola"},
      {namespace: "custom", key: "wrapper"},
      {namespace: "custom", key: "binder"},
      {namespace: "custom", key: "filler"},
      {namespace: "custom", key: "origin"},
      {namespace: "custom", key: "chapter"},
      {namespace: "custom", key: "burn_time"},
      {namespace: "custom", key: "ritual_notes"},
      {namespace: "custom", key: "storage_advice"}
    ]) {
      key
      value
      namespace
    }
  }
`;

const PRODUCT_CARD_FRAGMENT = `
  fragment ProductCardFields on Product {
    id
    handle
    title
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      url
      altText
      width
      height
    }
    metafields(identifiers: [
      {namespace: "custom", key: "short_descriptor"},
      {namespace: "custom", key: "flavour_notes"},
      {namespace: "custom", key: "aroma_notes"},
      {namespace: "custom", key: "body_strength"},
      {namespace: "custom", key: "vitola"},
      {namespace: "custom", key: "burn_time"},
      {namespace: "custom", key: "origin"},
      {namespace: "custom", key: "wrapper"},
      {namespace: "custom", key: "binder"},
      {namespace: "custom", key: "filler"}
    ]) {
      key
      value
    }
  }
`;

const COLLECTION_FRAGMENT = `
  fragment CollectionFields on Collection {
    id
    handle
    title
    description
    image {
      url
      altText
      width
      height
    }
    products(first: 50) {
      nodes {
        ...ProductCardFields
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
`;

export async function getProducts(first = 24) {
  const query = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        nodes {
          ...ProductCardFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
    ${PRODUCT_CARD_FRAGMENT}
  `;
  return shopifyFetch<{ products: { nodes: ProductCard[]; pageInfo: PageInfo } }>(query, { first });
}

export async function getProduct(handle: string) {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        ...ProductFields
      }
    }
    ${PRODUCT_FRAGMENT}
  `;
  const data = await shopifyFetch<{ product: Product | null }>(query, { handle });
  return data.product;
}

export async function getCollections(first = 10) {
  const query = `
    query GetCollections($first: Int!) {
      collections(first: $first) {
        nodes {
          id
          handle
          title
          image {
            url
            altText
          }
        }
      }
    }
  `;
  return shopifyFetch<{ collections: { nodes: Collection[] } }>(query, { first });
}

export async function getCollection(handle: string, first = 50) {
  const query = `
    query GetCollection($handle: String!, $first: Int!) {
      collection(handle: $handle) {
        ...CollectionFields
      }
    }
    ${COLLECTION_FRAGMENT}
  `;
  const data = await shopifyFetch<{ collection: CollectionWithProducts | null }>(query, {
    handle,
    first,
  });
  return data.collection;
}

export async function getProductRecommendations(productId: string) {
  const query = `
    query GetProductRecommendations($productId: ID!) {
      productRecommendations(productId: $productId) {
        ...ProductCardFields
      }
    }
    ${PRODUCT_CARD_FRAGMENT}
  `;
  const data = await shopifyFetch<{ productRecommendations: ProductCard[] }>(query, {
    productId,
  });
  return data.productRecommendations ?? [];
}

export async function getFeaturedProduct() {
  const query = `
    query GetFeaturedProduct {
      products(first: 1, query: "tag:featured") {
        nodes {
          ...ProductFields
        }
      }
    }
    ${PRODUCT_FRAGMENT}
  `;
  const data = await shopifyFetch<{ products: { nodes: Product[] } }>(query);
  return data.products.nodes[0] ?? null;
}

// Types
export interface ProductCard {
  id: string;
  handle: string;
  title: string;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  featuredImage: { url: string; altText: string | null; width: number; height: number } | null;
  metafields?: Array<{ key: string; value: string }>;
}

export interface Product extends ProductCard {
  description: string;
  descriptionHtml: string;
  images: { nodes: Array<{ url: string; altText: string | null; width: number; height: number }> };
  variants: {
    nodes: Array<{
      id: string;
      title: string;
      availableForSale: boolean;
      price: { amount: string; currencyCode: string };
      selectedOptions: Array<{ name: string; value: string }>;
    }>;
  };
  metafields?: Array<{ key: string; value: string; namespace: string }>;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  image?: { url: string; altText: string | null } | null;
}

export interface CollectionWithProducts extends Collection {
  description: string;
  image?: { url: string; altText: string | null; width: number; height: number } | null;
  products: { nodes: ProductCard[] };
}

export interface PageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}
