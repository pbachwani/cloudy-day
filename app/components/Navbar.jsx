import Link from "next/link";
import React from "react";

const Navbar = ({ itemCount }) => {
  return (
    <nav className="absolute w-full h-12 flex items-center justify-between z-2000 mx-auto top-0 bg-none">
      <div className="flex items-center justify-between gap-6 w-full mx-auto px-10">
        <Link href="/" className="font-semibold">
          Home
        </Link>
        <Link href="/shop" className="font-semibold">
          Store
        </Link>
        <Link href="/preorder" className="font-semibold">
          Preorder
        </Link>

        <Link href="/cart" className="text-sm underline">
          Cart{itemCount > 0 ? ` (${itemCount})` : ""}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
