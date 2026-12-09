import { shopifyFetch } from "./client";

import {
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_CART_QUERY,
} from "./queries";
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_LINES_REMOVE_MUTATION,
} from "./mutations";

function flattenConnection(connection) {
  return connection.edges.map((edge) => edge.node);
}

export async function getProducts({ first = 20 } = {}) {
  const data = await shopifyFetch({
    query: GET_PRODUCTS_QUERY,
    variables: { first },
  });

  const products = flattenConnection(data.products).map((product) => ({
    ...product,
    variants: flattenConnection(product.variants),
  }));

  return products;
}

export async function getProductByHandle(handle) {
  const data = await shopifyFetch({
    query: GET_PRODUCT_BY_HANDLE_QUERY,
    variables: { handle },
  });

  if (!data.product) return null;

  return {
    ...data.product,
    variants: flattenConnection(data.product.variants),
    images: flattenConnection(data.product.images),
  };
}

function normalizeCart(cart) {
  if (!cart) return null;
  return {
    ...cart,
    lines: flattenConnection(cart.lines),
  };
}

export async function getCart(cartId) {
  if (!cartId) return null;

  const data = await shopifyFetch({
    query: GET_CART_QUERY,
    variables: { cartId },
    cache: "no-store",
  });

  return normalizeCart(data.cart);
}

export async function createCart({ variantId, quantity = 1 }) {
  const data = await shopifyFetch({
    query: CART_CREATE_MUTATION,
    variables: { lines: [{ merchandiseId: variantId, quantity }] },
    cache: "no-store",
  });

  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length > 0) {
    throw new Error(userErrors.map((e) => e.message).join(", "));
  }

  return cart;
}

export async function addCartLines(cartId, { variantId, quantity = 1 }) {
  const data = await shopifyFetch({
    query: CART_LINES_ADD_MUTATION,
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] },
    cache: "no-store",
  });

  const { cart, userErrors } = data.cartLinesAdd;
  if (userErrors.length > 0) {
    throw new Error(userErrors.map((e) => e.message).join(", "));
  }

  return cart;
}

export async function updateCartLine(cartId, { lineId, quantity }) {
  const data = await shopifyFetch({
    query: CART_LINES_UPDATE_MUTATION,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
    cache: "no-store",
  });

  const { cart, userErrors } = data.cartLinesUpdate;
  if (userErrors.length > 0) {
    throw new Error(userErrors.map((e) => e.message).join(", "));
  }

  return cart;
}

export async function removeCartLine(cartId, lineId) {
  const data = await shopifyFetch({
    query: CART_LINES_REMOVE_MUTATION,
    variables: { cartId, lineIds: [lineId] },
    cache: "no-store",
  });

  const { cart, userErrors } = data.cartLinesRemove;
  if (userErrors.length > 0) {
    throw new Error(userErrors.map((e) => e.message).join(", "));
  }

  return cart;
}
