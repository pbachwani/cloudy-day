// import { cookies } from "next/headers";
// import Link from "next/link";
// import { getCart } from "@/lib/shopify/api";
// import CartLines from "./CartLines";

// export default async function CartPage() {
//   const cookieStore = await cookies();
//   const cartId = cookieStore.get("cartId")?.value ?? null;
//   const cart = await getCart(cartId);

//   if (!cart || cart.lines.length === 0) {
//     return (
//       <main className="mx-auto max-w-3xl px-6 py-12">
//         <h1 className="text-2xl font-semibold mb-4">Your cart</h1>
//         <p className="text-neutral-500 mb-6">Your cart is empty.</p>
//         <Link href="/preorder" className="underline text-sm">
//           Continue shopping
//         </Link>
//       </main>
//     );
//   }

//   return (
//     <main className="mx-auto max-w-3xl px-6 py-12">
//       <h1 className="text-2xl font-semibold mb-8">Your cart</h1>
//       <CartLines cart={cart} />
//     </main>
//   );
// }

import { cookies } from "next/headers";
import Link from "next/link";
import { getCart } from "@/lib/shopify/api";
import CartLines from "./CartLines";

export default async function CartPage() {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value ?? null;
  const cart = await getCart(cartId);

  const isEmpty = !cart || cart.lines.length === 0;

  return (
    <main className="min-h-screen bg-[#f5f0eb] text-[#36445B] px-5 md:px-10 lg:px-16 pt-32 pb-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-12 md:mb-16">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">
            Your Cloudy Day order
          </p>

          <div className="flex items-end justify-between">
            <h1 className="text-5xl md:text-7xl tracking-tight">
              Your bag<span className="text-[#A7A9A2]">.</span>
            </h1>

            {!isEmpty && (
              <p className="text-sm opacity-60 pb-2">
                {cart.lines.length} {cart.lines.length === 1 ? "item" : "items"}
              </p>
            )}
          </div>

          <div className="h-px bg-[#36445B]/20 mt-5" />
        </div>

        {isEmpty ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center text-center">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-50 mb-5">
              Nothing here yet
            </p>

            <h2 className="text-3xl md:text-4xl tracking-tight mb-4">
              Your bag is feeling a little empty.
            </h2>

            <p className="text-sm opacity-60 max-w-sm mb-8">
              Good things are worth making room for. Explore our sunscreen
              collection and find your everyday essential.
            </p>

            <Link
              href="/preorder"
              className="bg-[#36445B] text-[#FAFAF7] px-8 py-4 text-xs tracking-widest uppercase hover:text-[#36445B] transition-colors rounded-full hover:bg-[#f5f0eb]"
            >
              Explore the collection
            </Link>
          </div>
        ) : (
          <CartLines cart={cart} />
        )}
      </div>
    </main>
  );
}
