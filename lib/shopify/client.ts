import { createStorefrontApiClient } from "@shopify/storefront-api-client";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken =
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export const isShopifyConfigured = Boolean(domain && storefrontAccessToken);

export const storefrontClient = isShopifyConfigured
  ? createStorefrontApiClient({
      storeDomain: domain!,
      apiVersion: "2024-10",
      publicAccessToken: storefrontAccessToken!,
    })
  : null;

export async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  if (!storefrontClient) {
    throw new Error(
      "Shopify not configured. Add NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN to .env.local"
    );
  }

  const { data, errors } = await storefrontClient.request(query, {
    variables: variables ?? {},
  });

  if (errors) {
    const messages =
      "graphQLErrors" in errors && Array.isArray(errors.graphQLErrors)
        ? errors.graphQLErrors.map((e: { message?: string }) => e.message ?? "").join(", ")
        : "message" in errors
          ? String(errors.message)
          : "An error occurred";
    throw new Error(messages);
  }

  return data as T;
}
