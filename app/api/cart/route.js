import { cookies } from "next/headers";
import {
  getCart,
  createCart,
  addCartLines,
  updateCartLine,
  removeCartLine,
} from "@/lib/shopify/api";

const CART_COOKIE = "cartId";

async function getCartIdFromCookies() {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE)?.value ?? null;
}

async function setCartIdCookie(cartId) {
  const cookieStore = await cookies();
  cookieStore.set(CART_COOKIE, cartId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

// GET /api/cart — read the current cart
export async function GET() {
  const cartId = await getCartIdFromCookies();
  const cart = await getCart(cartId);
  return Response.json({ cart });
}

// POST /api/cart — add an item, creating the cart first if none exists yet
// POST /api/cart — add an item, creating the cart first if none exists yet
export async function POST(request) {
  const { variantId, quantity = 1 } = await request.json();

  if (!variantId) {
    return Response.json({ error: "variantId is required" }, { status: 400 });
  }

  try {
    let cartId = await getCartIdFromCookies();
    let cart;

    if (!cartId) {
      cart = await createCart({ variantId, quantity });
      await setCartIdCookie(cart.id);
    } else {
      try {
        cart = await addCartLines(cartId, { variantId, quantity });
      } catch (error) {
        // The cookie can point to a cart that's completed checkout, expired,
        // or otherwise no longer exists on Shopify's side. In that case,
        // start a fresh cart rather than surfacing the error to the user.
        if (/does not exist|not found|invalid/i.test(error.message)) {
          cart = await createCart({ variantId, quantity });
          await setCartIdCookie(cart.id);
        } else {
          throw error;
        }
      }
    }

    return Response.json({ cart });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
// PATCH /api/cart — update a line's quantity
export async function PATCH(request) {
  const { lineId, quantity } = await request.json();
  const cartId = await getCartIdFromCookies();

  if (!cartId || !lineId || quantity == null) {
    return Response.json(
      { error: "cartId (cookie), lineId, and quantity are required" },
      { status: 400 },
    );
  }

  try {
    const cart = await updateCartLine(cartId, { lineId, quantity });
    return Response.json({ cart });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/cart — remove a line
export async function DELETE(request) {
  const { lineId } = await request.json();
  const cartId = await getCartIdFromCookies();

  if (!cartId || !lineId) {
    return Response.json(
      { error: "cartId (cookie) and lineId are required" },
      { status: 400 },
    );
  }

  try {
    const cart = await removeCartLine(cartId, lineId);
    return Response.json({ cart });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
