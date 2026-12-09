"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

function formatPrice(amount, currencyCode) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(amount);
}

// Builds { "Size": ["S", "M", "L"], "Color": ["Black", "White"] } from variants
function getOptionMap(variants) {
  const map = {};
  for (const variant of variants) {
    for (const { name, value } of variant.selectedOptions) {
      if (!map[name]) map[name] = [];
      if (!map[name].includes(value)) map[name].push(value);
    }
  }
  return map;
}

function findMatchingVariant(variants, selectedOptions) {
  return variants.find((variant) =>
    variant.selectedOptions.every(
      (opt) => selectedOptions[opt.name] === opt.value,
    ),
  );
}

export default function ProductForm({ product }) {
  const router = useRouter();
  const optionMap = useMemo(() => getOptionMap(product.variants), [product]);

  const [selectedOptions, setSelectedOptions] = useState(() => {
    // Default to the first variant's options
    const first = product.variants[0];
    const initial = {};
    first?.selectedOptions.forEach((opt) => {
      initial[opt.name] = opt.value;
    });
    return initial;
  });

  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState("idle"); // idle | adding | added | error

  const selectedVariant = useMemo(
    () => findMatchingVariant(product.variants, selectedOptions),
    [product.variants, selectedOptions],
  );

  function handleOptionChange(name, value) {
    setStatus("idle");
    setSelectedOptions((prev) => ({ ...prev, [name]: value }));
  }

  async function handleAddToCart() {
    if (!selectedVariant) return;
    setStatus("adding");

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variantId: selectedVariant.id,
          quantity,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setStatus("added");
      router.refresh();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  const hasOptions = Object.keys(optionMap).length > 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        {selectedVariant && (
          <p className="text-lg text-neutral-600 mt-1">
            {formatPrice(
              selectedVariant.price.amount,
              selectedVariant.price.currencyCode,
            )}
          </p>
        )}
      </div>

      {product.description && (
        <p className="text-neutral-600 leading-relaxed">
          {product.description}
        </p>
      )}

      {hasOptions && (
        <div className="flex flex-col gap-4">
          {Object.entries(optionMap).map(([name, values]) => (
            <div key={name}>
              <p className="text-sm font-medium mb-2">{name}</p>
              <div className="flex flex-wrap gap-2">
                {values.map((value) => {
                  const isSelected = selectedOptions[name] === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleOptionChange(name, value)}
                      className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                        isSelected
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-300 hover:border-neutral-500"
                      }`}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3">
        <label htmlFor="quantity" className="text-sm font-medium">
          Qty
        </label>
        <input
          id="quantity"
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="w-16 border border-neutral-300 rounded-md px-2 py-1 text-sm"
        />
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!selectedVariant?.availableForSale || status === "adding"}
        className="w-full py-3 rounded-md bg-neutral-900 text-white font-medium hover:bg-neutral-800 disabled:bg-neutral-300 disabled:cursor-not-allowed transition-colors"
      >
        {!selectedVariant?.availableForSale
          ? "Out of stock"
          : status === "adding"
            ? "Adding..."
            : status === "added"
              ? "Added ✓"
              : status === "error"
                ? "Something went wrong — retry"
                : "Add to cart"}
      </button>
    </div>
  );
}
