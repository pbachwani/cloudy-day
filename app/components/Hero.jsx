"use client";

import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Mousewheel } from "swiper/modules";
import { motion } from "motion/react";

import "swiper/css";
import "swiper/css/free-mode";
import Link from "next/link";

const images = [
  "/hero/1.jpg",
  "/hero/2.jpg",
  "/hero/3.jpg",
  "/hero/4.jpg",
  "/hero/5.jpg",
  "/hero/6.jpg",
  "/hero/7.jpg",
  "/hero/8.jpg",
  "/hero/9.jpg",
  "/hero/10.jpg",
  "/hero/11.jpg",
  "/hero/12.jpg",
  "/hero/13.jpg",
  "/hero/14.jpg",
  "/hero/15.jpg",
];

const Hero = () => {
  const swiperRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (!swiperRef.current) return;

      if (window.innerWidth < 768) {
        swiperRef.current.autoplay.start();
      } else {
        swiperRef.current.autoplay.stop();
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <main className="relative w-full h-svh overflow-hidden text-[#36445B]">
      {/* text-[#36445B] text-[#f5f0eb] */}
      {/* Logo */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20">
        <img
          src="/logo-blue.png"
          alt="Cloudy Day Logo"
          className="w-100 h-auto"
          draggable="false"
        />
      </div>

      {/* Intro */}
      <div className="absolute top-[16%] md:top-[20%] px-4 md:px-10 z-20 w-full max-w-150 flex flex-col gap-4 font-raleway">
        <p className="md:text-2xl text-xl leading-[1.15] tracking-[-0.02em] text-justify font-semibold">
          Cloudy Day is skincare made for everyday life. Simple formulas, good
          ingredients, and products that feel good on your skin. No fuss and no
          complicated routines, just skincare that works.
        </p>
      </div>
      <Link
        href="/early-access"
        className="absolute bottom-6 md:bottom-10 right-4 md:right-10 md:px-10 z-20 flex flex-col gap-4 font-raleway"
      >
        <div className=" md:text-2xl text-xl tracking-[-0.02em] ">
          Join the <span className="font-bold animate-pulse">waitlist</span>
        </div>
      </Link>

      {/* Image Swiper */}
      <div className="absolute inset-0 flex items-end">
        <Swiper
          modules={[FreeMode, Mousewheel, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={4.5}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          //   speed={5000}
          freeMode={{
            enabled: true,
            momentum: true,
            momentumRatio: 0.35,
            momentumBounce: false,
            minimumVelocity: 0,
          }}
          mousewheel={{
            sensitivity: 0.2,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2.1,
              spaceBetween: 12,
              speed: 3000,
            },

            768: {
              slidesPerView: 3.5,
              spaceBetween: 16,
            },

            1200: {
              slidesPerView: 4.5,
              spaceBetween: 20,
              speed: 600,
            },
          }}
          className="hero-swiper"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="hero-slide"
              >
                <img
                  src={image}
                  alt={`Slide ${index + 1}`}
                  draggable="false"
                  className="w-full h-full object-cover pointer-events-none select-none origin-left"
                />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </main>
  );
};

export default Hero;
