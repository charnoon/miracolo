import { isShopifyConfigured } from "./client";
import * as queries from "./queries";
import {
  mockProducts,
  mockProductDetail,
  mockCollections,
} from "./mock-data";
import type { ProductCard, Product, CollectionWithProducts } from "./queries";

export async function getProducts(first = 24) {
  if (!isShopifyConfigured) {
    return {
      products: { nodes: mockProducts, pageInfo: { hasNextPage: false, endCursor: null } },
    };
  }
  try {
    return await queries.getProducts(first);
  } catch (err) {
    console.error("getProducts failed, using mock data:", err);
    return {
      products: { nodes: mockProducts, pageInfo: { hasNextPage: false, endCursor: null } },
    };
  }
}

export async function getProduct(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured) {
    const match = mockProducts.find((p) => p.handle === handle);
    if (!match) return null;
    return {
      ...mockProductDetail,
      ...match,
      metafields: mockProductDetail.metafields,
    } as Product;
  }
  return queries.getProduct(handle);
}

export async function getCollections(first = 10) {
  if (!isShopifyConfigured) {
    return {
      collections: {
        nodes: mockCollections.map((c) => ({
          id: c.id,
          handle: c.handle,
          title: c.title,
          image: c.image,
        })),
      },
    };
  }
  try {
    return await queries.getCollections(first);
  } catch (err) {
    console.error("getCollections failed, using mock data:", err);
    return {
      collections: {
        nodes: mockCollections.map((c) => ({
          id: c.id,
          handle: c.handle,
          title: c.title,
          image: c.image,
        })),
      },
    };
  }
}

export async function getCollection(
  handle: string,
  first = 50
): Promise<CollectionWithProducts | null> {
  if (!isShopifyConfigured) {
    const match = mockCollections.find((c) => c.handle === handle);
    return match ?? mockCollections[1]; // Fall back to "all"
  }
  try {
    return await queries.getCollection(handle, first);
  } catch (err) {
    console.error("getCollection failed, using mock data:", err);
    const match = mockCollections.find((c) => c.handle === handle);
    return match ?? mockCollections[1];
  }
}

export async function getProductRecommendations(
  productId: string
): Promise<ProductCard[]> {
  if (!isShopifyConfigured) {
    return mockProducts.filter((p) => p.id !== productId).slice(0, 4);
  }
  return queries.getProductRecommendations(productId);
}

export async function getFeaturedProduct(): Promise<Product | null> {
  if (!isShopifyConfigured) {
    return {
      ...mockProductDetail,
      ...mockProducts[0],
      metafields: mockProductDetail.metafields,
    } as Product;
  }
  const product = await queries.getFeaturedProduct();
  if (product) return product;
  const [first] = (await queries.getProducts(1)).products.nodes;
  return first ? queries.getProduct(first.handle) : null;
}
