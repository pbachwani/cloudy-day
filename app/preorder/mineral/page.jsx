import BottleMineral from "@/app/components/BottleMineral";
import { getProducts } from "@/lib/shopify/api";

import React from "react";

const page = async () => {
  const products = await getProducts({ first: 20 });
  console.log(products);

  const mineral = products.find(
    (product) => product.handle === "calm-mineral-sunscreen",
  );

  return (
    <main className="mx-auto w-full">
      <BottleMineral product={mineral} />
    </main>
  );
};

export default page;
