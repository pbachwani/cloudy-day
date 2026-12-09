"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

function formatPrice(amount, currencyCode) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(amount);
}

export default function CartLines({ cart }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState(null);

  async function updateQuantity(lineId, quantity) {
    setError(null);
    try {
      const res = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineId, quantity }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      startTransition(() => router.refresh());
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeLine(lineId) {
    setError(null);
    try {
      const res = await fetch("/api/cart", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineId }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      startTransition(() => router.refresh());
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex flex-col divide-y divide-neutral-200">
        {cart.lines.map((line) => {
          const { merchandise } = line;
          return (
            <div key={line.id} className="flex gap-4 py-4">
              {merchandise.product.featuredImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={merchandise.product.featuredImage.url}
                  alt={
                    merchandise.product.featuredImage.altText ||
                    merchandise.product.title
                  }
                  className="w-20 h-20 object-cover rounded-md bg-neutral-100"
                />
              ) : (
                <div className="w-20 h-20 rounded-md bg-neutral-100" />
              )}

              <div className="flex-1 flex flex-col gap-1">
                <p className="font-medium text-sm">
                  {merchandise.product.title}
                </p>
                {merchandise.title !== "Default Title" && (
                  <p className="text-sm text-neutral-500">
                    {merchandise.title}
                  </p>
                )}
                <p className="text-sm text-neutral-500">
                  {formatPrice(
                    merchandise.price.amount,
                    merchandise.price.currencyCode,
                  )}
                </p>

                <div className="flex items-center gap-3 mt-2">
                  <input
                    type="number"
                    min={1}
                    defaultValue={line.quantity}
                    disabled={isPending}
                    onBlur={(e) => {
                      const quantity = Math.max(1, Number(e.target.value));
                      if (quantity !== line.quantity) {
                        updateQuantity(line.id, quantity);
                      }
                    }}
                    className="w-16 border border-neutral-300 rounded-md px-2 py-1 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeLine(line.id)}
                    disabled={isPending}
                    className="text-sm text-neutral-500 underline hover:text-neutral-800"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
        <p className="font-medium">Subtotal</p>
        <p className="font-medium">
          {formatPrice(
            cart.cost.subtotalAmount.amount,
            cart.cost.subtotalAmount.currencyCode,
          )}
        </p>
      </div>

      <a
        href={cart.checkoutUrl}
        className="w-full py-3 text-center rounded-md bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors"
      >
        Checkout
      </a>
    </div>
  );
}
