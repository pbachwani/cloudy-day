// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import React, { useEffect, useState } from "react";
// import { motion } from "motion/react";

// const Navbar = ({ itemCount }) => {
//   // const [show, setShow] = useState(false);
//   // const [lastScrollY, setLastScrollY] = useState(0);

//   // useEffect(() => {
//   //   const handleScroll = () => {
//   //     const currentY = window.scrollY;

//   //     if (currentY > lastScrollY && currentY > 500) {
//   //       // scrolling down
//   //       setShow(true);
//   //     } else {
//   //       setShow(false);
//   //       // scrolling up
//   //     }

//   //     setLastScrollY(currentY);
//   //     // console.log("current Y: ", currentY);
//   //     // console.log("last Y: ", lastScrollY);
//   //   };

//   //   window.addEventListener("scroll", handleScroll);
//   //   return () => window.removeEventListener("scroll", handleScroll);
//   // }, [lastScrollY]);

//   return (
//     <motion.nav
//       // initial={{ opacity: 0 }}
//       // animate={{ opacity: show ? 1 : 0 }}
//       // exit={{ opacity: 0 }}
//       // transition={{ duration: 0.4, delay: 1 }}
//       className="fixed w-full flex items-center justify-center z-2000 top-0 h-fit"
//     >
//       {/* fixed md:top-8 top-4 left-1/2 -translate-x-1/2  */}
//       <div className="flex items-center gap-8 bg-[#36445B]/80 backdrop-blur-md w-fit h-12 rounded-full text-white mt-4 md:mt-8">
//         {/* Logo */}
//         <Link
//           href="/"
//           className="shrink-0 w-28 md:w-36 h-auto flex justify-center items-center bg-[#f5f0eb] rounded-full scale-105 group"
//         >
//           <Image
//             src="/logo-blue.png"
//             loading="eager"
//             alt="Logo"
//             width={144}
//             height={48}
//             className="w-full min-h-12 object-contain p-2 md:px-4 hover:scale-105 ease-in-out duration-300"
//           />
//         </Link>

//         <Link href="/" className="font-semibold hidden shrink-0">
//           Home
//         </Link>

//         <Link href="/preorder" className="font-semibold shrink-0">
//           Shop
//         </Link>

//         {/* Cart */}
//         <Link
//           href="/cart"
//           className="shrink-0 text-sm underline flex items-center gap-2 pr-8"
//         >
//           <Image
//             src="/cart-icon.svg"
//             alt="Cart"
//             width={24}
//             height={24}
//             className="w-6 h-6 object-contain"
//           />
//           {itemCount > 0 && <span>({itemCount})</span>}
//         </Link>
//       </div>
//     </motion.nav>
//   );
// };

// export default Navbar;

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const Navbar = ({ itemCount }) => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 500);

    handleScroll(); // handles reloads or back navigation mid-page
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const show = !isHome || scrolled;

  return (
    <motion.nav
      initial={false}
      animate={{
        opacity: show ? 1 : 0,
        visibility: show ? "visible" : "hidden",
      }}
      transition={{ duration: 0.4 }}
      className="fixed w-full flex items-center justify-center z-2000 top-0 h-fit"
    >
      <div className="flex items-center gap-8 bg-[#36445B]/80 backdrop-blur-md w-fit h-12 rounded-full text-white mt-4 md:mt-8">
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
          Shop
        </Link>

        {/* Cart */}
        <Link
          href="/cart"
          className="shrink-0 text-sm underline flex items-center gap-2 pr-8"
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
