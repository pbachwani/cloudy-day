"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BottleScene from "./ui/BottleScene";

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
    title: "Your Product Name",
    body: "Hero. Bottle sits centre-right, facing front.",
    pose: { rotY: 0, rotX: 0, x: 1.4, y: 0, z: 0, scale: 1 },
  },
  {
    id: "detail",
    align: "right",
    eyebrow: "The details",
    title: "Turn it around",
    body: "Bottle spins to show the back label and moves left.",
    pose: { rotY: Math.PI, rotX: 0.05, x: -1.4, y: 0, z: 0, scale: 1.1 },
  },
  {
    id: "closeup",
    align: "left",
    eyebrow: "Close up",
    title: "Get closer",
    body: "Bottle scales up and tilts, good for a texture or ingredient story.",
    pose: {
      rotY: Math.PI * 1.6,
      rotX: -0.15,
      rotZ: 0.15,
      x: 1.6,
      y: -0.3,
      z: 1,
      scale: 1.5,
    },
  },
  {
    id: "cta",
    align: "center",
    eyebrow: "Ready?",
    title: "Add to cart",
    body: "Bottle returns to centre, smaller, as the final call to action.",
    pose: { rotY: Math.PI * 2, rotX: 0, x: 0, y: 0.4, z: -0.5, scale: 0.9 },
  },
];

const alignClass = {
  left: "justify-start text-left",
  right: "justify-end text-left",
  center: "justify-center text-center pt-[45vh]",
};

export default function BottleHome() {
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

  return (
    <main ref={wrapRef} className="relative z-0">
      <BottleScene
        poses={sections.map((s) => s.pose)}
        progressRef={progressRef}
      />

      <div className="relative z-100">
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className={`flex min-h-screen items-center px-6 md:px-16 ${alignClass[s.align]}`}
          >
            <div className="max-w-md">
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
        ))}
      </div>
    </main>
  );
}
