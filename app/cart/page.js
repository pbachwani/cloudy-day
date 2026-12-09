import { cookies } from "next/headers";
import Link from "next/link";
import { getCart } from "@/lib/shopify/api";
import CartLines from "./CartLines";

export default async function CartPage() {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value ?? null;
  const cart = await getCart(cartId);

  if (!cart || cart.lines.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-2xl font-semibold mb-4">Your cart</h1>
        <p className="text-neutral-500 mb-6">Your cart is empty.</p>
        <Link href="/" className="underline text-sm">
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold mb-8">Your cart</h1>
      <CartLines cart={cart} />
    </main>
  );
}
