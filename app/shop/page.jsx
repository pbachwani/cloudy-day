import { getProducts } from "@/lib/shopify/api";
import React from "react";
import CloudSky from "../components/ui/CloudSky";

const ShopPage = async () => {
  const products = await getProducts({ first: 20 });
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      {/* <CloudSky /> */}
      <h1 className="text-2xl font-semibold mb-8">Products</h1>
      {products.length === 0 ? (
        <p className="text-neutral-500">
          No products found. Add some products to your dev store, or check your
          .env.local credentials.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const price = product.priceRange.minVariantPrice;

            return (
              <a
                key={product.id}
                href={`/products/${product.handle}`}
                className="group block"
              >
                <div className="aspect-square bg-neutral-100 rounded-lg overflow-hidden mb-3">
                  {product.featuredImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText || product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : null}
                </div>
                <h2 className="text-sm font-medium">{product.title}</h2>
                <p className="text-sm text-neutral-500">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: price.currencyCode,
                  }).format(price.amount)}
                </p>
              </a>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default ShopPage;
