// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const Preorder = () => {
//   return (
//     <main className="w-full bg-[#f5f0eb] text-black">
//       <div className="h-full min-h-screen flex flex-col justify-center gap-10 items-center">
//         <h1>Preorder</h1>
//         <p>Pick your SPF</p>
//         <div className="w-full h-full flex flex-col lg:flex-row items-center justify-between gap-20">
//           {/* left */}
//           <Link
//             href="/preorder/mineral"
//             className="w-1/2 h-full flex flex-col items-center justify-center"
//           >
//             <h2>Calm Mineral Sunscreen</h2>
//             <p>SPF 50 | PA++++</p>
//             <img
//               src="/images/hybrid.png"
//               alt="Hybrid Sunscreen"
//               className="w-auto h-120 object-cover"
//             />
//           </Link>
//           {/* right */}
//           <Link
//             href="/preorder/hybrid"
//             className="w-1/2 h-full flex flex-col items-center justify-center"
//           >
//             <h2>Hybrid Matte Sunscreen</h2>
//             <p>SPF 50 | PA++++</p>
//             <img
//               src="/images/hybrid.png"
//               alt="Hybrid Sunscreen"
//               className="w-auto h-120 object-cover"
//             />
//           </Link>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Preorder;

// import Link from "next/link";
// import BottleViewer from "../components/ui/BottleViewer";

// const products = [
//   {
//     name: "Calm Mineral Sunscreen",
//     href: "/preorder/mineral",
//     model: "/models/mineral.glb",
//     color: "#87596A",
//     desc: "For those looking for a gentler feeling option.",
//     skin: "For sensitive skin type.",
//   },
//   {
//     name: "Hybrid Matte Sunscreen",
//     href: "/preorder/hybrid",
//     model: "/models/hybrid.glb",
//     color: "#36445B",
//     desc: "For those who prefer a matte, comfortable finish.",
//     skin: "for normal skin type.",
//   },
// ];

// const Preorder = () => {
//   return (
//     <main className="w-full text-black bg-[#f5f0eb]">
//       {/* <CloudSky /> */}

//       <div className="flex flex-col h-full lg:h-screen justify-start items-start pt-24">
//         <div className="flex flex-col justify-start items-start w-full px-30">
//           <h2 className="text-3xl md:text-7xl">Starting with the</h2>
//           <h2 className="text-3xl md:text-7xl">everyday essential.</h2>
//           <p className="mt-12 text-xl max-w-3xl">
//             Different skin needs require different formulations, but one common
//             intention making sun protection easier.
//           </p>
//         </div>

//         <div className="lg:absolute bottom-0 w-full h-fit flex flex-col lg:flex-row items-center justify-between">
//           {products.map((p) => (
//             <div
//               key={p.href}
//               style={{
//                 "--product-color": p.color,
//               }}
//               className="group relative isolate flex flex-col items-center lg:w-1/2 lg:pb-10 before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(to_top,var(--product-color)_0%,transparent_50%)] before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100"
//             >
//               <div className="absolute bottom-[20%] right-0 -rotate-90 opacity-0 group-hover:opacity-100">
//                 {p.skin}
//               </div>
//               <BottleViewer model={p.model} className="w-full h-120" />
//               <div className="flex gap-4">
//                 <Link href={p.href} className="text-center cursor-pointer">
//                   <h2
//                     // style={{ color: p.color }}
//                     className={`text-2xl md:text-4xl font-medium transition-all duration-500 ease-out group-hover:md:scale-105 origin-bottom group-hover:text-[#f5f0eb]`}
//                   >
//                     {p.name}
//                   </h2>
//                   <p className="group-hover:text-[#f5f0eb] font-bold">
//                     {p.desc}
//                   </p>

//                   <p className="mt-4 uppercase text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out">
//                     View product
//                   </p>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Preorder;

// 3rd

import Link from "next/link";
import BottleViewer from "../components/ui/BottleViewer";

const products = [
  {
    name: "Calm Mineral Sunscreen",
    href: "/preorder/mineral",
    model: "/models/mineral-no-cap.glb",
    color: "#87596A",
    desc: "For those looking for a gentler feeling option.",
    skin: "For sensitive skin",
  },
  {
    name: "Hybrid Matte Sunscreen",
    href: "/preorder/hybrid",
    model: "/models/hybrid-no-cap.glb",
    color: "#36445B",
    desc: "For those who prefer a matte, comfortable finish.",
    skin: "For normal skin",
  },
];

const Preorder = () => {
  return (
    <main className="w-full text-black bg-[#f5f0eb]">
      <div className="flex flex-col h-full lg:h-screen justify-start items-start lg:pt-32 pt-[30vh]">
        <div className="flex flex-col lg:items-center w-full lg:px-20 px-4 gap-4">
          {/* <div className="flex flex-col text-nowrap max-lg:font-semibold">
            <h2 className="text-3xl lg:text-7xl">Starting with the</h2>
            <h2 className="text-3xl lg:text-7xl">everyday essential.</h2>
          </div>
          <p className="lg:text-xl max-w-2xl">
            We have got two formulations for you, each created with a specific
            purpose in mind.
          </p> */}
          <h2 className="text-3xl lg:text-7xl text-center max-lg:font-semibold">
            Bringing you the everyday essential.
          </h2>
          <p className="lg:text-xl text-center">
            We have got two formulations for you, each created with a specific
            purpose in mind.
          </p>
        </div>

        <div className="lg:absolute bottom-0 w-full h-fit flex flex-col lg:flex-row items-center justify-between">
          {products.map((p) => (
            <div
              key={p.href}
              style={{
                "--product-color": p.color,
              }}
              className="group relative isolate flex flex-col items-center lg:w-1/2 lg:pb-20 pb-20 before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(to_top,var(--product-color)_0%,transparent_80%)] before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100 focus-within:before:opacity-100"
            >
              {/* Bottle stays free to drag / rotate — no link overlay on it */}
              <BottleViewer
                model={p.model}
                className="w-fit h-100 lg:h-90 max-lg:my-4"
              />

              {/* Everything in this block is one big click target */}
              <div className="relative flex flex-col items-center gap-3 px-4 text-center">
                <span className="rounded-full border border-(--product-color) px-4 py-1 text-sm font-medium uppercase tracking-wide text-(--product-color) transition-colors duration-300 group-hover:border-[#f5f0eb] group-hover:text-[#f5f0eb]">
                  {p.skin}
                </span>

                <h2 className="origin-bottom text-2xl font-medium transition-all duration-500 ease-out md:text-4xl group-hover:text-[#f5f0eb] group-hover:md:scale-105">
                  {p.name}
                </h2>

                <p className="font-bold transition-colors duration-300 group-hover:text-[#f5f0eb]">
                  {p.desc}
                </p>

                <Link
                  href={p.href}
                  aria-label={`Preorder ${p.name}`}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-(--product-color) px-8 py-3 text-xs font-medium uppercase tracking-wide text-[#f5f0eb] transition-all duration-300 ease-out after:absolute after:inset-0 group-hover:bg-[#f5f0eb] group-hover:text-(--product-color) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--product-color) group-hover:underline underline-offset-3"
                >
                  View Product
                  {/* <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span> */}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Preorder;
