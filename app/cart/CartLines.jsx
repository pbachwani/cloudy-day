// "use client";

// import { useState, useTransition } from "react";
// import { useRouter } from "next/navigation";

// function formatPrice(amount, currencyCode) {
//   return new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: currencyCode,
//   }).format(amount);
// }

// export default function CartLines({ cart }) {
//   const router = useRouter();
//   const [isPending, startTransition] = useTransition();
//   const [error, setError] = useState(null);

//   async function updateQuantity(lineId, quantity) {
//     setError(null);
//     try {
//       const res = await fetch("/api/cart", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ lineId, quantity }),
//       });
//       const data = await res.json();
//       if (data.error) throw new Error(data.error);
//       startTransition(() => router.refresh());
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   async function removeLine(lineId) {
//     setError(null);
//     try {
//       const res = await fetch("/api/cart", {
//         method: "DELETE",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ lineId }),
//       });
//       const data = await res.json();
//       if (data.error) throw new Error(data.error);
//       startTransition(() => router.refresh());
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   return (
//     <div className="flex flex-col gap-6">
//       {error && <p className="text-sm text-red-600">{error}</p>}

//       <div className="flex flex-col divide-y divide-neutral-200">
//         {cart.lines.map((line) => {
//           const { merchandise } = line;
//           return (
//             <div key={line.id} className="flex gap-4 py-4">
//               {merchandise.product.featuredImage ? (
//                 // eslint-disable-next-line @next/next/no-img-element
//                 <img
//                   src={merchandise.product.featuredImage.url}
//                   alt={
//                     merchandise.product.featuredImage.altText ||
//                     merchandise.product.title
//                   }
//                   className="w-20 h-20 object-cover rounded-md bg-neutral-100"
//                 />
//               ) : (
//                 <div className="w-20 h-20 rounded-md bg-neutral-100" />
//               )}

//               <div className="flex-1 flex flex-col gap-1">
//                 <p className="font-medium text-sm">
//                   {merchandise.product.title}
//                 </p>
//                 {merchandise.title !== "Default Title" && (
//                   <p className="text-sm text-neutral-500">
//                     {merchandise.title}
//                   </p>
//                 )}
//                 <p className="text-sm text-neutral-500">
//                   {formatPrice(
//                     merchandise.price.amount,
//                     merchandise.price.currencyCode,
//                   )}
//                 </p>

//                 <div className="flex items-center gap-3 mt-2">
//                   <input
//                     type="number"
//                     min={1}
//                     defaultValue={line.quantity}
//                     disabled={isPending}
//                     onBlur={(e) => {
//                       const quantity = Math.max(1, Number(e.target.value));
//                       if (quantity !== line.quantity) {
//                         updateQuantity(line.id, quantity);
//                       }
//                     }}
//                     className="w-16 border border-neutral-300 rounded-md px-2 py-1 text-sm"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => removeLine(line.id)}
//                     disabled={isPending}
//                     className="text-sm text-neutral-500 underline hover:text-neutral-800"
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
//         <p className="font-medium">Subtotal</p>
//         <p className="font-medium">
//           {formatPrice(
//             cart.cost.subtotalAmount.amount,
//             cart.cost.subtotalAmount.currencyCode,
//           )}
//         </p>
//       </div>

//       <a
//         href={cart.checkoutUrl}
//         className="w-full py-3 text-center rounded-md bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors"
//       >
//         Checkout
//       </a>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

function formatPrice(amount, currencyCode) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(amount);
}

export default function CartLines({ cart }) {
  const router = useRouter();

  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  async function updateQuantity(lineId, quantity) {
    if (isPending || quantity < 1) return;

    setError(null);
    setIsPending(true);

    try {
      const res = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineId, quantity }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Unable to update your cart.");
      }

      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsPending(false);
    }
  }

  async function removeLine(lineId) {
    if (isPending) return;

    setError(null);
    setIsPending(true);

    try {
      const res = await fetch("/api/cart", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineId }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Unable to remove this item.");
      }

      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-14 lg:gap-20">
      {/* Cart items */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between pb-5 border-b border-[#36445B]/20">
          <p className="font-mono text-[10px] tracking-[0.15em] uppercase opacity-60">
            Your items
          </p>

          <p className="font-mono text-[10px] tracking-widest uppercase opacity-60">
            {cart.lines.length} products
          </p>
        </div>

        {cart.lines.map((line) => {
          const { merchandise } = line;
          const image = merchandise.product.featuredImage;

          return (
            <div
              key={line.id}
              className="grid grid-cols-[112px_1fr] md:grid-cols-[150px_1fr] gap-5 md:gap-8 py-8 border-b border-[#36445B]/20"
            >
              {/* Product image */}
              <div className="w-full aspect-square bg-[#EAE9E2]/10 overflow-hidden flex items-center justify-center">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image.url}
                    alt={image.altText || merchandise.product.title}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                ) : null}
              </div>

              {/* Product details */}
              <div className="flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h2 className="text-base md:text-lg tracking-tight">
                        {merchandise.product.title}
                      </h2>

                      {merchandise.title !== "Default Title" && (
                        <p className="text-xs opacity-60 mt-1">
                          {merchandise.title}
                        </p>
                      )}
                    </div>

                    <p className="text-sm whitespace-nowrap">
                      {formatPrice(
                        Number(merchandise.price.amount) * line.quantity,
                        merchandise.price.currencyCode,
                      )}
                    </p>
                  </div>

                  <p className="text-xs opacity-60 mt-2">
                    {formatPrice(
                      merchandise.price.amount,
                      merchandise.price.currencyCode,
                    )}{" "}
                    / unit
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6">
                  {/* Quantity */}
                  <div className="flex items-center border border-[#36445B]/25 h-9">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={isPending || line.quantity <= 1}
                      onClick={() => updateQuantity(line.id, line.quantity - 1)}
                      className="w-9 h-full text-sm hover:bg-[#36445B]/10 disabled:opacity-30 transition-colors"
                    >
                      −
                    </button>

                    <span className="w-8 text-center text-xs tabular-nums">
                      {line.quantity}
                    </span>

                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={isPending}
                      onClick={() => updateQuantity(line.id, line.quantity + 1)}
                      className="w-9 h-full text-sm hover:bg-[#36445B]/10 disabled:opacity-30 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => removeLine(line.id)}
                    className="text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 underline underline-offset-4 transition-opacity disabled:opacity-30"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {error && <p className="text-sm text-red-600 mt-5">{error}</p>}

        <Link
          href="/preorder"
          className="text-xs tracking-widest uppercase opacity-60 hover:opacity-100 mt-8 w-fit transition-opacity"
        >
          ← Continue shopping
        </Link>
      </div>

      {/* Order summary */}
      <aside className="lg:sticky lg:top-28 h-fit">
        <div className="bg-[#36445B] text-[#f5f0eb] p-7 md:p-9">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60 mb-10">
            The details
          </p>

          <h2 className="text-3xl tracking-tight mb-8">
            Order summary<span className="opacity-50">.</span>
          </h2>

          <div className="flex justify-between items-center py-5 border-y border-white/20">
            <p className="text-sm opacity-70">Subtotal</p>

            <p className="text-base tabular-nums">
              {formatPrice(
                cart.cost.subtotalAmount.amount,
                cart.cost.subtotalAmount.currencyCode,
              )}
            </p>
          </div>

          <div className="flex justify-between items-start py-5 border-b border-white/20">
            <p className="text-sm opacity-70">Shipping</p>

            <p className="text-xs opacity-60 text-right max-w-[150px]">
              Free Shipping Pan India
            </p>
          </div>

          <div className="flex justify-between items-center py-6">
            <p className="text-sm">Total</p>

            <p className="text-xl tabular-nums">
              {formatPrice(
                cart.cost.subtotalAmount.amount,
                cart.cost.subtotalAmount.currencyCode,
              )}
            </p>
          </div>

          <a
            href={cart.checkoutUrl}
            aria-disabled={isPending}
            className={`flex items-center justify-center w-full py-5 bg-[#f5f0eb] text-[#36445B] text-xs font-medium tracking-[0.15em] uppercase hover:bg-white transition-colors ${
              isPending ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Proceed to checkout →
          </a>

          <p className="text-[10px] text-center opacity-50 mt-5 tracking-wide">
            Secure checkout · Powered by Razorpay
          </p>
        </div>

        <p className="text-[10px] text-center opacity-50 mt-5 tracking-widest uppercase">
          Made for everyday protection.
        </p>
      </aside>
    </div>
  );
}
