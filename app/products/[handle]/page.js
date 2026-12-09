import { notFound } from "next/navigation";
import { getProductByHandle } from "@/lib/shopify/api";
import ProductForm from "./ProductForm";

export default async function ProductPage({ params }) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  const images =
    product.images.length > 0
      ? product.images
      : [product.featuredImage].filter(Boolean);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-4">
          {images.length === 0 ? (
            <div className="aspect-square bg-neutral-100 rounded-lg" />
          ) : (
            images.map((image, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={image.url}
                src={image.url}
                alt={image.altText || `${product.title} ${i + 1}`}
                className="w-full rounded-lg object-cover"
              />
            ))
          )}
        </div>

        <ProductForm product={product} />
      </div>
    </main>
  );
}
