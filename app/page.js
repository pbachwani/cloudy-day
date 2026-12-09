import { getProducts } from "@/lib/shopify/api";
import BottleHome from "./components/BottleHome";
import Hero from "./components/Hero";

export default async function HomePage() {
  return (
    <main className=" w-full">
      {/* <BottleHome /> */}
      <Hero />
    </main>
  );
}
