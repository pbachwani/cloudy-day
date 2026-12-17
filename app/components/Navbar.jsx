// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const Navbar = ({ itemCount }) => {
//   return (
//     <nav className="absolute w-full h-12 flex items-center justify-between z-2000 mx-auto top-0 bg-none">
//       <div className="fixed left-1/2 -translate-x-1/2 top-0 flex items-center gap-8 mx-auto pr-10 bg-[#36445B] w-fit max-w-5xl h-12 mt-8 rounded-full text-white">
//         <Link
//           href="/"
//           className="w-full h-full z-20 flex justify-center items-center bg-[#f5f0eb] rounded-full scale-105 min-w-40"
//         >
//           <img
//             src="/logo-blue.png"
//             alt=""
//             className="w-full h-full object-contain py-2 min-h-8"
//           />
//         </Link>
//         <Link href="/" className="font-semibold max-md:hidden">
//           Home
//         </Link>
//         {/* <Link href="/shop" className="font-semibold">
//           Store
//         </Link> */}
//         <Link href="/preorder" className="font-semibold">
//           Preorder
//         </Link>

//         <Link href="/cart" className="text-sm underline flex gap-2 max-w-fit">
//           <img src="/cart-icon.svg" alt="Cart" className="w-16 h-fit " />
//           <span className="">{itemCount > 0 ? ` (${itemCount})` : ""}</span>
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const Navbar = ({ itemCount }) => {
  // const [show, setShow] = useState(false);
  // const [lastScrollY, setLastScrollY] = useState(0);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const currentY = window.scrollY;

  //     if (currentY > lastScrollY && currentY > 500) {
  //       // scrolling down
  //       setShow(true);
  //     } else {
  //       setShow(false);
  //       // scrolling up
  //     }

  //     setLastScrollY(currentY);
  //     // console.log("current Y: ", currentY);
  //     // console.log("last Y: ", lastScrollY);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [lastScrollY]);

  return (
    <motion.nav
      // initial={{ opacity: 0 }}
      // animate={{ opacity: show ? 1 : 0 }}
      // exit={{ opacity: 0 }}
      // transition={{ duration: 0.4, delay: 1 }}
      className="absolute w-full flex items-center justify-center z-2000 top-0"
    >
      <div className="fixed md:top-8 top-4 left-1/2 -translate-x-1/2 flex items-center gap-8 pr-8 bg-[#36445B]/80 backdrop-blur-md w-fit max-w-[90%] h-12 rounded-full text-white">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 w-28 md:w-36 h-auto flex justify-center items-center bg-[#f5f0eb] rounded-full scale-105 group"
        >
          <Image
            src="/logo-blue.png"
            loading="eager"
            alt="Logo"
            width={144}
            height={48}
            className="w-full min-h-12 object-contain p-2 md:px-4 hover:scale-105 ease-in-out duration-300"
          />
        </Link>

        <Link href="/" className="font-semibold hidden shrink-0">
          Home
        </Link>

        <Link href="/preorder" className="font-semibold shrink-0">
          Preorder
        </Link>

        {/* Cart */}
        <Link
          href="/cart"
          className="shrink-0 text-sm underline flex items-center gap-2"
        >
          <Image
            src="/cart-icon.svg"
            alt="Cart"
            width={24}
            height={24}
            className="w-6 h-6 object-contain"
          />
          {itemCount > 0 && <span>({itemCount})</span>}
        </Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
