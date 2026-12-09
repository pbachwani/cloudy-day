import Image from "next/image";
import Link from "next/link";
import React from "react";

const Preorder = () => {
  return (
    <main className="w-full bg-[#f5f0eb] text-black">
      <div className="h-full min-h-screen flex flex-col justify-center gap-10 items-center">
        <h1>Preorder</h1>
        <p>Pick your SPF</p>
        <div className="w-full h-full flex flex-col lg:flex-row items-center justify-between gap-20">
          {/* left */}
          <Link
            href="/preorder/mineral"
            className="w-1/2 h-full flex flex-col items-center justify-center"
          >
            <h2>Calm Mineral Sunscreen</h2>
            <p>SPF 50 | PA++++</p>
            <img
              src="/images/hybrid.png"
              alt="Hybrid Sunscreen"
              className="w-auto h-120 object-cover"
            />
          </Link>
          {/* right */}
          <Link
            href="/preorder/hybrid"
            className="w-1/2 h-full flex flex-col items-center justify-center"
          >
            <h2>Hybrid Matte Sunscreen</h2>
            <p>SPF 50 | PA++++</p>
            <img
              src="/images/hybrid.png"
              alt="Hybrid Sunscreen"
              className="w-auto h-120 object-cover"
            />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Preorder;
