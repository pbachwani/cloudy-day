"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";

function clampQuantity(value) {
  const quantity = Number(value);
  return Number.isFinite(quantity) ? Math.max(1, Math.floor(quantity)) : 1;
}

export default function AddToCartButton({
  variantId,
  availableForSale = true,
  label = "Pre-order now",
  className = "",
  buttonColor,
}) {
  const bgColor = buttonColor;
  console.log(bgColor);
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState("idle");
  let hybrid = true;

  if (bgColor == "#87596A") hybrid = false;

  function updateQuantity(value) {
    setQuantity(clampQuantity(value));
    setStatus("idle");
  }

  // console.log("Button colour:", buttonColor);
  // console.log("Resolved colour:", bgColor);

  async function handleAddToCart() {
    if (!variantId || !availableForSale || status === "adding") return;

    setStatus("adding");

    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variantId, quantity }),
      });
      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || "Could not add this item to the cart.");
      }

      setStatus("added");
      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  const isDisabled = !variantId || !availableForSale || status === "adding";

  const buttonLabel = !variantId
    ? "Unavailable"
    : !availableForSale
      ? "Out of stock"
      : status === "adding"
        ? "Adding..."
        : status === "added"
          ? "Added ✓"
          : status === "error"
            ? "Try again"
            : label;

  return (
    <div className="flex flex-col">
      <div
        className={`inline-flex w-full max-w-md overflow-hidden rounded-full border border-black/15 bg-white/90 shadow-[0_12px_35px_rgba(0,0,0,0.12)] backdrop-blur-sm ${className}`}
      >
        <div
          className="flex shrink-0 items-center gap-1 border-r border-black/10 px-2"
          aria-label="Quantity"
        >
          <button
            type="button"
            onClick={() => updateQuantity(quantity - 1)}
            disabled={quantity <= 1 || status === "adding"}
            aria-label="Decrease quantity"
            className="grid size-9 place-items-center rounded-full text-xl text-black/70 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            {"−"}
          </button>

          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(event) => updateQuantity(event.target.value)}
            disabled={status === "adding"}
            aria-label="Quantity"
            className="w-8 appearance-none bg-transparent text-center text-sm font-medium text-black outline-none disabled:cursor-not-allowed"
          />

          <button
            type="button"
            onClick={() => updateQuantity(quantity + 1)}
            disabled={status === "adding"}
            aria-label="Increase quantity"
            className="grid size-9 place-items-center rounded-full text-xl text-black/70 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isDisabled}
          style={{
            backgroundColor: bgColor,
          }}
          className={clsx(
            `min-w-0 flex-1 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-[#f5f0eb]! disabled:cursor-not-allowed disabled:bg-neutral-400 cursor-pointer`,
            hybrid ? "hover:text-[#36445B]" : "hover:text-[##87596A]",
          )}
        >
          {buttonLabel}
        </button>
      </div>
      <p className="mt-4">
        Shipping starts{" "}
        <span className="font-bold w-fit"> 27th December 2026</span>
      </p>
    </div>
  );
}
