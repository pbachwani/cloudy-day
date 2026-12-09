const domain = process.env.SHOPIFY_STORE_DOMAIN;
const privateToken = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION;

const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;

/**
 * Runs a GraphQL query/mutation against the Shopify Storefront API.
 * This only ever runs server-side (route handlers, server components),
 * so we use the private token, which isn't restricted by CORS and
 * carries higher rate limits than the public token.
 */
export async function shopifyFetch({
  query,
  variables = {},
  cache = "default",
}) {
  if (!domain || !privateToken || !apiVersion) {
    throw new Error(
      "Missing Shopify env vars. Check .env.local against .env.local.example",
    );
  }

  const fetchOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token": privateToken,
    },
    body: JSON.stringify({ query, variables }),
  };

  if (cache === "no-store") {
    // Cart reads/mutations must always hit Shopify fresh — never cached.
    fetchOptions.cache = "no-store";
  } else {
    // Product data can be cached briefly at the fetch layer; tune later
    // with revalidation tags once webhooks are wired up.
    fetchOptions.next = { revalidate: 60 };
  }

  const res = await fetch(endpoint, fetchOptions);

  const json = await res.json();

  if (json.errors) {
    console.error(
      "Shopify GraphQL errors:",
      JSON.stringify(json.errors, null, 2),
    );
    throw new Error("Failed to fetch from Shopify Storefront API");
  }

  return json.data;
}
