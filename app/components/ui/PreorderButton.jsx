"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";

export default function PreorderButton() {
  const buttonRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkPosition = () => {
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();

      const isMobile = window.innerWidth <= 1025;

      const visible = isMobile
        ? rect.top <= window.innerHeight - 40
        : rect.left <= window.innerWidth / 2;

      setIsVisible(visible);
    };

    checkPosition();

    window.addEventListener("scroll", checkPosition, {
      passive: true,
    });

    window.addEventListener("resize", checkPosition);

    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, []);

  return (
    <motion.div
      ref={buttonRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{
        duration: 0.7,
        ease: [0.645, 0.045, 0.355, 1],
        delay: 0.5,
      }}
      className="w-fit translate-x-2 rounded-full bg-[#36445B] px-8 py-2 text-[#f5f0eb] underline-offset-3 transition-all duration-300 ease-out hover:bg-[#f5f0eb] hover:text-[#36445B] hover:underline max-lg:underline inline-block"
    >
      <Link href="/preorder">Preorder now</Link>
    </motion.div>
  );
}
