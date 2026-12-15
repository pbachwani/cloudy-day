import { getProducts } from "@/lib/shopify/api";
import BottleHome from "./components/BottleHome";
import Hero from "./components/Hero";
import Homepage from "./components/Homepage";
import FullScreenLanding from "./components/ui/FullScreenLanding";

export default async function HomePage() {
  return (
    <main className="">
      {/* <BottleHome /> */}
      {/* <Hero /> */}
      {/* <FullScreenLanding /> */}
      <Homepage />
    </main>
  );
}
