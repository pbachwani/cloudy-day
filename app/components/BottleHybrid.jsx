"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import BottleSceneHybrid from "./ui/BottleSceneHybrid";
import { useMediaQuery } from "react-responsive";
import ProductForm from "../products/[handle]/ProductForm";
import AddToCartButton from "./AddToCartButton";

import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Each section = one scroll "stop" for the bottle.
 * `pose` is where the bottle sits when that section is centred.
 * Between two sections the bottle eases from one pose to the next.
 *
 * pose: rotY / rotX / rotZ (radians), x / y / z (world units), scale (1 = default)
 * align: where the text goes, opposite the bottle so they don't overlap.
 */
const sections = [
  {
    id: "hero",
    align: "left",
    eyebrow: "Introducing",
    title: "Hybrid Matte Sunscreen",
    body: "Confortable Everyday SPF",
    pose: { rotY: -0.65, rotX: 0, x: 1.4, y: 0, z: 0, scale: 1 },
    poseM: { rotY: -0.4, rotX: 0, x: 0, y: -0.8, z: 0, scale: 0.9 },
  },
  {
    id: "detail1",
    align: "right",
    eyebrow: "",
    title: `Broad-spectrum ${"\n"} UVA & UVB protection.`,
    body: "SPF 50+ | PA++++",
    // pose: { rotY: Math.PI, rotX: 0.05, x: -1.4, y: 0, z: 0, scale: 1.1 },
    pose: {
      rotY: -Math.PI + 1.5,
      rotX: 0.05,
      x: -1.4,
      y: -0.5,
      z: 0,
      scale: 2.7,
    },
    poseM: {
      rotY: -Math.PI + 1.5,
      rotX: 0.05,
      x: 0,
      y: -0.4,
      z: 1.7,
      scale: 0.7,
    },
  },
  {
    id: "detail2",
    align: "right",
    eyebrow: "The details",
    title: "Key Ingredients",
    body: `Hyaluronic : Hydrates and plumps \n
          Allantoin : Soothes and softens\n
          Niacinamide : Supports barrier and improves skin tone`,
    // pose: { rotY: Math.PI, rotX: 0.05, x: -1.4, y: 0, z: 0, scale: 1.1 },
    pose: {
      rotY: -Math.PI + 1.5,
      rotX: 0.05,
      x: -1.4,
      y: 0.8,
      z: 0,
      scale: 2.7,
    },
    poseM: {
      rotY: -Math.PI + 1.5,
      rotX: -0.2,
      x: 0,
      y: -0.5,
      z: 0,
      scale: 1.1,
    },
  },
  {
    id: "detail3",
    align: "right",
    eyebrow: "The details",
    title: "Turn it around",
    body: "Bottle spins to show the back label and moves left.",
    // pose: { rotY: Math.PI, rotX: 0.05, x: -1.4, y: 0, z: 0, scale: 1.1 },
    pose: {
      rotY: -Math.PI + 1.5,
      rotX: 0.05,
      x: -1.4,
      y: 1.5,
      z: 0,
      scale: 2.7,
    },
    poseM: {
      rotY: -Math.PI + 1.5,
      rotX: 0,
      x: 0,
      y: -0.2,
      z: 0.5,
      scale: 0.9,
    },
  },

  // next
  {
    id: "closeup",
    align: "left",
    eyebrow: "Close up",
    title: "Ingredients",
    body: "Bottle scales up and tilts, good for a texture or ingredient story.",
    pose: {
      rotY: -Math.PI - 0.27,
      rotX: 0.05,
      // rotZ: 0.15,
      x: 1.6,
      y: -0.08,
      // z: 1,
      scale: 1.7,
    },
    poseM: {
      rotY: -Math.PI + 0.2,
      rotX: -0.15,
      // rotZ: 0.15,
      x: 0,
      y: -0.6,
      z: 2,
      scale: 0.9,
    },
  },
  {
    id: "closeup1",
    align: "left",
    eyebrow: "Close up",
    title: "Ingredients",
    body: "Bottle scales up and tilts, good for a texture or ingredient story.",
    pose: {
      rotY: -Math.PI + 0.17,
      rotX: 0.05,
      // rotZ: 0.15,
      x: 0,
      y: -0.08,
      // z: 1,
      scale: 1.5,
    },
    poseM: {
      rotY: -Math.PI - 0.2,
      rotX: -0.15,
      // rotZ: 0.15,
      x: 0,
      y: -0.6,
      z: 2,
      scale: 0.9,
    },
  },
  {
    id: "cta",
    align: "center",
    eyebrow: "Ready?",
    title: "Add to cart",
    body: "Bottle returns to centre, smaller, as the final call to action.",
    pose: { rotY: -0.5, rotX: 0, x: 0, y: 0.4, z: -0.5, scale: 0.9 },
    poseM: { rotY: -0.5, rotX: 0.05, x: 0, y: 0.4, z: -0.5, scale: 1 },
  },
];

const alignClass = {
  left: "justify-start text-left",
  right: "justify-end text-left",
  center: "justify-center text-center pt-[45vh]",
};

export default function BottleHybrid({ product }) {
  let ctaVisible = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const ctaSection = document.getElementById("cta");
      if (ctaSection) {
        const rect = ctaSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        ctaVisible[1](isVisible);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // console.log(ctaVisible);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ctaVisible]);
  // Refs for the scroll trigger and the progress of the bottle animation
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const wrapRef = useRef(null);
  const progressRef = useRef(0); // 0 → sections.length - 1, read by the 3D scene every frame

  useEffect(() => {
    const ctx = gsap.context(() => {
      // One trigger over the whole page drives the bottle
      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progressRef.current = self.progress * (sections.length - 1);
        },
      });

      // Simple text reveal per section
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, []);
  return (
    <main ref={wrapRef} className="relative z-200 bg-transparent">
      <div className="z-10">
        <BottleSceneHybrid
          poses={sections.map((s) => (isMobile ? s.poseM : s.pose))}
          progressRef={progressRef}
        />
      </div>

      <div className="relative -z-10 text-white bg-transparent">
        {/* Section 1 */}
        <section
          id="hero"
          key="hero"
          className={`flex min-h-screen items-start md:items-center max-md:mt-40 px-6 md:px-16 justify-start text-left text-black relative`}
        >
          <div className="max-w-2xl md:pl-20">
            <p
              data-reveal
              className="mb-3 uppercase tracking-[0.2em] opacity-60"
            >
              Introducing
            </p>
            <h2 data-reveal className="mb-4 text-4xl font-medium md:text-8xl">
              Hybrid Matte Sunscreen
            </h2>
            <p data-reveal className="text-lg opacity-70">
              Confortable Everyday SPF
            </p>
            {/* <div className="flex gap-4 mt-10">
              <p>SPF50+</p>
              <p>PA++++</p>
            </div> */}

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-pulse">
              <span>scroll down</span>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section
          id="detail1"
          key="detail1"
          className={`flex min-h-screen items-center px-6 md:px-16 justify-end text-left  bg-linear-to-b from-10% to-90% to-[#1f1f1f] from-[#0a1a2f] relative`}
        >
          <div className="max-w-lg sticky md:top-40 top-16">
            <p
              data-reveal
              className="mb-3 text-xs uppercase tracking-[0.2em] opacity-60"
            ></p>
            <h2 data-reveal className="mb-4 text-4xl font-medium md:text-6xl">
              Broad-spectrum UVA & UVB protection.
            </h2>
            <p data-reveal className="text-base opacity-70">
              SPF 50+ | PA++++
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section
          id="detail2"
          key="detail2"
          className={`flex min-h-screen items-center px-6 md:px-16 justify-start md:justify-end text-left bg-linear-to-b from-0% to-90% from-[#1f1f1f] to-[#0a1a2f] relative`}
        >
          <div className="max-w-lg gap-2 md:pr-20 sticky md:top-40 top-16">
            <p
              data-reveal
              className="mb-3 text-xs uppercase tracking-[0.2em] opacity-60"
            ></p>
            <h2
              data-reveal
              className="mb-4 text-4xl font-medium md:text-6xl text-nowrap"
            >
              Key Ingredients
            </h2>
            <div data-reveal className="text-base flex flex-col gap-2 pl-1">
              <p>
                <span className="opacity-100 ">Hyaluronic</span> : Hydrates and
                plumps
              </p>
              <p>Allantoin : Soothes and softens</p>
              <p>Niacinamide : Supports barrier and improves skin tone</p>
            </div>
          </div>
        </section>
        {/* Section 4 */}
        <section
          id="detail3"
          key="detail3"
          className={`flex min-h-screen items-start md:items-center py-16 px-6 md:px-16 justify-end text-left  bg-linear-to-b from-10% to-90% to-[#1f1f1f] from-[#0a1a2f]`}
        >
          <div className="max-w-lg sticky md:top-40 top-16">
            <p
              data-reveal
              className="mb-3 text-xs uppercase tracking-[0.2em] opacity-60"
            ></p>
            <h2 data-reveal className="mb-4 text-4xl font-medium md:text-6xl">
              Designed for your skin&apos;s everyday needs.
            </h2>
          </div>
        </section>
        {/* Section 5 */}
        <section
          id="closeup"
          key="closeup"
          className={`flex min-h-screen items-start py-16 md:items-center px-6 md:px-16 text-black relative`}
        >
          <div className="max-w-xl md:pl-20 sticky md:top-40 top-16">
            <p
              data-reveal
              className="mb-2.5 text-xs uppercase tracking-[0.2em] opacity-60"
            ></p>
            <h2
              data-reveal
              className="md:mb-1.5 mb-1 text-4xl font-medium md:text-6xl"
            >
              Everything you must know about your sunscreen,
            </h2>
            <p data-reveal className="mb-4 text-4xl font-medium md:text-6xl">
              in one place.
            </p>
          </div>
        </section>
        {/* Section 6 */}
        <section
          id="closeup1"
          key="closeup1"
          className={`flex h-[80vh] items-start py-16 md:items-center px-6 md:px-16 text-black relative`}
        >
          <div className="max-w-xl md:pl-20 sticky md:top-40 top-16 hidden">
            <p
              data-reveal
              className="mb-2.5 text-xs uppercase tracking-[0.2em] opacity-60"
            ></p>
            <h2
              data-reveal
              className="md:mb-1.5 mb-1 text-4xl font-medium md:text-6xl"
            >
              Everything you must know about your sunscreen,
            </h2>
            <p data-reveal className="mb-4 text-4xl font-medium md:text-6xl">
              in one place.
            </p>
          </div>
        </section>
        {/* Section 7 */}
        <section
          id="cta"
          key="cta"
          className={`flex min-h-screen items-center px-6 md:px-16 ${alignClass["center"]} text-black`}
        >
          <div className="max-w-lg">
            <p
              data-reveal
              className="mb-3 text-xs uppercase tracking-[0.2em] opacity-60"
            ></p>
            <h2 data-reveal className="mb-2 text-4xl font-medium md:text-6xl">
              Pre-order now
            </h2>

            <p data-reveal className="mb-4 font-medium ">
              for ₹ 999/-
            </p>
          </div>
        </section>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ctaVisible ? 1 : 0 }}
        className="absolute bottom-0 w-full h-screen flex items-end md:pb-28 pb-20 justify-center px-4"
      >
        {/* <ProductForm product={product} /> */}
        <AddToCartButton
          variantId={product?.variants?.[0]?.id}
          availableForSale={product?.variants?.[0]?.availableForSale}
          label="Add to cart"
          className="z-2000"
          productName={product?.title}
          buttonColor="#36445B"
        />
      </motion.div>
    </main>
  );
}

{
  /* {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className={`flex min-h-screen items-center px-6 md:px-16 ${alignClass[s.align]}`}
          >
            <div className="max-w-lg">
              <p
                data-reveal
                className="mb-3 text-xs uppercase tracking-[0.2em] opacity-60"
              >
                {s.eyebrow}
              </p>
              <h2 data-reveal className="mb-4 text-4xl font-medium md:text-6xl">
                {s.title}
              </h2>
              <p data-reveal className="text-base opacity-70">
                {s.body}
              </p>
            </div>
          </section>
        ))} */
}
