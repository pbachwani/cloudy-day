import BottleHybrid from "@/app/components/BottleHybrid";
import { getProducts } from "@/lib/shopify/api";

import React from "react";

const page = async () => {
  const products = await getProducts({ first: 20 });
  // console.log(products);

  const hybrid = products.find(
    (product) => product.handle === "hybrid-matte-sunscreen",
  );

  return (
    <main className="mx-auto w-full">
      <BottleHybrid product={hybrid} />
    </main>
  );
};

export default page;
