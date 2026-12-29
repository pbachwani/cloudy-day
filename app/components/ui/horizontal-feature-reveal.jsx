// // Built using Hyperiux Vault: https://vault.hyperiux.com
// "use client";
// import gsap from "gsap";
// import ScrollTrigger from "gsap/dist/ScrollTrigger";
// import { SplitText } from "gsap/dist/SplitText";
// import React, { useEffect, useId } from "react";

// gsap.registerPlugin(ScrollTrigger, SplitText);
// const defaultPropertiesData = [];
// function prefersReducedMotion() {
//   if (typeof window === "undefined") return false;
//   return (
//     window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
//   );
// }
// function HorizontalScrollComp({
//   propertiesData = defaultPropertiesData,
//   bgColor = "#ffffff",
//   textColor = "#f5f0eb",
//   translateX = 30,
//   cardGap = 15,
// }) {
//   const travel = Math.max(0, translateX);
//   const uid = useId().replace(/:/g, "");
//   const sectionId = `industries-${uid}`;
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       if (window.innerWidth <= 1025) return;
//       const reducedMotion = prefersReducedMotion();
//       gsap.set(
//         ".industry-img, .industry-no, .industry-title, .industry-content",
//         { opacity: 1 },
//       );
//       gsap.to(".industry-container", {
//         xPercent: -79,
//         ease: "none",
//         scrollTrigger: {
//           trigger: `#${sectionId}`,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//         },
//       });
//       if (reducedMotion) {
//         ScrollTrigger.refresh();
//         return;
//       }
//       const head = document.querySelector(".industry-head");
//       if (head) {
//         const headSplit = new SplitText(head, { type: "chars" });
//         gsap.from(headSplit.chars, {
//           yPercent: () =>
//             (Math.random() < 0.5 ? 1 : -1) * (200 * Math.random()),
//           xPercent: () => 200 * Math.random(),
//           stagger: 0.1,
//           duration: 1,
//           ease: "back.out",
//           scrollTrigger: {
//             trigger: `#${sectionId}`,
//             start: "top top",
//             end: "20% top",
//             scrub: true,
//           },
//         });
//       }
//       const cards = document.querySelectorAll(".industry-card");
//       cards.forEach((card, i) => {
//         const cfg = propertiesData[i]?.triggers || {};
//         const startNo = cfg.no?.start || "top 70%";
//         const endNo = cfg.no?.end || "top 40%";
//         const startTitle = cfg.title?.start || "top 70%";
//         const endTitle = cfg.title?.end || "top 40%";
//         const startContent = cfg.content?.start || "top 70%";
//         const endContent = cfg.content?.end || "top 40%";
//         const startImg = cfg.img?.start || "top 70%";
//         const endImg = cfg.img?.end || "top 40%";
//         const noEl = card.querySelector(`[class*="industry-no-"]`);
//         if (noEl) {
//           const splitNo = new SplitText(noEl, {
//             type: "chars,lines",
//             mask: "lines",
//           });
//           gsap.from(splitNo.chars, {
//             y: 150,
//             rotate: 10,
//             stagger: 0.1,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: `#${sectionId}`,
//               start: startNo,
//               end: endNo,
//               toggleActions: "play none none reverse",
//             },
//           });
//         }
//         // FIXED: query property-title instead of industry-title
//         const titleEl = card.querySelector(`[class*="property-title-"]`);
//         if (titleEl) {
//           const titleLines = new SplitText(titleEl, {
//             type: "lines",
//             mask: "lines",
//           });
//           gsap.set(titleEl, { lineHeight: 1.2 });
//           gsap.set(titleLines.lines, { lineHeight: 1.2 });
//           gsap.from(titleLines.lines, {
//             yPercent: 100,
//             stagger: 0.08,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: `#${sectionId}`,
//               start: startTitle,
//               end: endTitle,
//               // markers: true,
//               toggleActions: "play none none reverse",
//             },
//           });
//         }
//         // FIXED: query property-content instead of industry-content
//         const contentEls = card.querySelectorAll(
//           `[class*="property-content-"]`,
//         );
//         contentEls.forEach((contentEl) => {
//           const contentLines = new SplitText(contentEl, {
//             type: "lines",
//             mask: "lines",
//           });
//           gsap.from(contentLines.lines, {
//             yPercent: 100,
//             stagger: 0.08,
//             delay: 0.3,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: `#${sectionId}`,
//               start: startContent,
//               end: endContent,
//               toggleActions: "play none none reverse",
//             },
//           });
//         });
//         // this one was already okay, but keep it consistent
//         const propertyImgs = card.querySelectorAll(`[class*="industry-img-"]`);
//         // Zoomed in (at least 1.4x) so the +/- travel never shows the
//         // container's edges.
//         const imageScale = Math.max(1.4, 1 + (2 * travel) / 100);
//         propertyImgs.forEach((propertyImg) => {
//           gsap.fromTo(
//             propertyImg,
//             { xPercent: -travel, scale: imageScale },
//             {
//               xPercent: travel,
//               scale: imageScale,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: `#${sectionId}`,
//                 start: startImg,
//                 end: endImg,
//                 scrub: true,
//                 // markers:true
//               },
//             },
//           );
//         });
//       });
//       ScrollTrigger.refresh();
//     });
//     return () => ctx.revert();
//   }, [propertiesData, sectionId, travel]);
//   return (
//     <section
//       className="w-screen h-[600vh] relative z-10 max-[1025px]:mt-0 max-[1025px]:h-fit max-[1025px]:py-[15%] max-[1025px]:px-[7vw] bg-[#36445B] text-[#f5f0eb]"
//       //   style={{ backgroundColor: bgColor, color: textColor }}
//       id={sectionId}
//     >
//       <div className="w-screen overflow-hidden h-screen justify-center items-center sticky top-0 max-[1025px]:static max-[1025px]:w-full max-[1025px]:h-fit max-[1025px]:flex max-[1025px]:flex-col max-[1025px]:items-start">
//         <div
//           className="flex flex-nowrap w-fit industry-container gap-(--card-gap) max-[1025px]:flex-col max-[1025px]:gap-[10vw] max-md:gap-[15vw]"
//           style={{ "--card-gap": `${cardGap}vw` }}
//         >
//           {propertiesData.map((property, index) => (
//             <div
//               key={index}
//               className="w-screen h-screen flex gap-[5vw] industry-card max-[1025px]:h-fit max-[1025px]:flex-col-reverse max-[1025px]:w-full"
//             >
//               <div className="flex flex-col gap-[5vh] md:w-[60%] pt-[12%] max-md:pt-0 w-full first:md:pl-20">
//                 {/* <p
//                   className={`text-[6em] font-medium font-display leading-none opacity-0 industry-no industry-no-${property.no} max-[1025px]:text-[10vw] max-[1025px]:opacity-100`}
//                 >
//                   {property.number}
//                 </p> */}

//                 <div className="w-full h-fit flex flex-col gap-[4vh] max-md:gap-[7vw]">
//                   <h3
//                     className={`text-[4em] opacity-0 industry-title max-md:text-[9vw] max-[1025px]:text-[7.5vw] max-[1025px]:opacity-100 leading-[1.3] ${property.titleClass}`}
//                   >
//                     {property.title}
//                   </h3>

//                   <div className="space-y-[1.5vw] max-[1025px]:text-[2.5vw] max-md:text-[4.2vw] max-w-3/4">
//                     {property.paragraphs.map((para, pIndex) => (
//                       <p
//                         key={pIndex}
//                         className={`opacity-0 industry-content max-[1025px]:opacity-100 ${property.contentClass}`}
//                       >
//                         {para}
//                       </p>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="md:w-[60vw] h-screen overflow-hidden max-[1025px]:w-full max-[1025px]:rounded-[2vw] flex justify-center items-center ">
//                 <img
//                   src={property.image}
//                   alt={`property-img-${index + 1}`}
//                   className={`w-auto h-screen object-cover origin-center opacity-0 industry-img industry-${property.imgClass} max-[1025px]:opacity-100`}
//                   width={500}
//                   height={1080}
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// const PROPERTIES_DATA = [
//   {
//     number: "01",
//     imgClass: "img-1",
//     no: "1",
//     titleClass: "property-title-1",
//     contentClass: "property-content-1",
//     title: "Burj Khalifa",
//     image: "/images/homepage/img1.avif",
//     paragraphs: [
//       "Burj Khalifa represents the highest standard of luxury living in Dubai, combining iconic architecture, unmatched skyline views, and an address that carries global prestige.",
//       "From ultra-premium residences to a location at the heart of Downtown Dubai, the property offers immediate access to luxury retail, fine dining, and a lifestyle defined by exclusivity, convenience, and long-term value.",
//     ],
//     triggers: {
//       img: { start: "-10% top", end: "10% top" },
//       no: { start: "-1% top", end: "5% top" },
//       title: { start: "-1% top", end: "5% top" },
//       content: { start: "-1% top", end: "5% top" },
//     },
//   },
//   {
//     number: "02",
//     imgClass: "img-2",
//     no: "2",
//     titleClass: "property-title-2",
//     contentClass: "property-content-2",
//     title: "Palm Jumeirah",
//     image: "/images/homepage/img2.avif",
//     paragraphs: [
//       "Palm Jumeirah is one of Dubai’s most sought-after waterfront destinations, known for its private beachfront residences, resort-style environment, and exceptional coastal views.",
//       "Whether for end-use or investment, the location offers a rare combination of luxury, privacy, and international appeal, making it one of the strongest lifestyle-led property assets in the region.",
//     ],
//     triggers: {
//       img: { start: "-5% top", end: "35% top" },
//       no: { start: "18% top", end: "23% top" },
//       title: { start: "18% top", end: "23% top" },
//       content: { start: "18% top", end: "23% top" },
//     },
//   },
//   {
//     number: "03",
//     imgClass: "img-3",
//     no: "3",
//     titleClass: "property-title-3",
//     contentClass: "property-content-3",
//     title: "Dubai Marina",
//     image: "/images/homepage/img3.avif",
//     paragraphs: [
//       "Dubai Marina offers a dynamic urban waterfront experience, blending high-rise luxury apartments with vibrant retail, dining, and leisure experiences in one connected district.",
//       "Its strong rental demand, premium lifestyle positioning, and consistent desirability make Dubai Marina a compelling option for both investors and residents seeking modern city living.",
//     ],
//     triggers: {
//       img: { start: "25% top", end: "65% top" },
//       no: { start: "45% top", end: "50% top" },
//       title: { start: "45% top", end: "50% top" },
//       content: { start: "45% top", end: "50% top" },
//     },
//   },
//   {
//     number: "04",
//     imgClass: "img-4",
//     no: "4",
//     titleClass: "property-title-4",
//     contentClass: "property-content-4",
//     title: "Dubai Creek Harbour",
//     image: "/images/homepage/img4.avif",
//     paragraphs: [
//       "Dubai Creek Harbour is emerging as one of the city’s most future-ready residential destinations, offering refined waterfront living with a strong focus on design, accessibility, and long-term growth.",
//       "With its master-planned ecosystem, premium residences, and strong development vision, the district is positioned as a next-generation address for buyers seeking both lifestyle and appreciation potential.",
//     ],
//     triggers: {
//       img: { start: "45% top", end: "85% top" },
//       no: { start: "65% top", end: "70% top" },
//       title: { start: "65% top", end: "70% top" },
//       content: { start: "65% top", end: "70% top" },
//     },
//   },
// ];
// export const HorizontalFeatureReveal = ({
//   bgColor = "#ffffff",
//   textColor = "#000000",
//   translateX = 30,
//   cardGap = 15,
// }) => {
//   return (
//     <div>
//       <HorizontalScrollComp
//         propertiesData={PROPERTIES_DATA}
//         bgColor={bgColor}
//         textColor={textColor}
//         translateX={translateX}
//         cardGap={cardGap}
//       />
//     </div>
//   );
// };
// export default HorizontalFeatureReveal;

// version 2 working for desktop
// "use client";

// import gsap from "gsap";
// import ScrollTrigger from "gsap/dist/ScrollTrigger";
// import { SplitText } from "gsap/dist/SplitText";
// import Link from "next/link";
// import React, { useEffect, useId, useRef } from "react";
// import { motion } from "motion/react";
// import Image from "next/image";

// gsap.registerPlugin(ScrollTrigger, SplitText);

// function prefersReducedMotion() {
//   return (
//     window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
//   );
// }

// export default function HorizontalFeatureReveal({
//   bgColor = "#36445B",
//   textColor = "#f5f0eb",
//   translateX = 30,
//   cardGap = 5,
// }) {
//   const rootRef = useRef(null);
//   const uid = useId().replace(/:/g, "");
//   const sectionId = `feature-reveal-${uid}`;

//   const roadPath = `
//     M 3 160
//     C 8 143 11 133 16 126
//     C 28 108 40 102 55 102
//     C 85 101 112 111 151 112
//     C 184 113 218 101 248 99
//     C 270 99 287 106 294 116
//     C 308 126 320 143 329 152
//     C 350 178 375 207 400 221
//     C 430 240 462 251 491 254
//     C 522 260 554 262 585 261
//     C 620 260 650 253 677 245
//     C 710 235 739 221 763 207
//     C 794 188 822 164 845 142
//     C 865 123 890 108 916 96
//     C 946 84 980 78 1010 74
//     C 1040 71 1075 68 1106 66
//     C 1140 63 1175 58 1201 53
//     C 1225 47 1240 40 1257 31
//     C 1280 19 1307 12 1335 9
//     C 1365 5 1398 3 1428 3
//     C 1475 3 1522 7 1568 11
//     C 1615 16 1661 22 1707 29
//     L 1718 31
//   `;

//   useEffect(() => {
//     const root = rootRef.current;

//     if (!root || window.innerWidth <= 1025) return;

//     const ctx = gsap.context(() => {
//       const track = root.querySelector(".industry-container");
//       const cards = root.querySelectorAll(".industry-card");
//       const images = root.querySelectorAll(".industry-img");
//       const headings = root.querySelectorAll(".industry-title");
//       const paragraphs = root.querySelectorAll(".industry-content");

//       gsap.set([...images, ...headings, ...paragraphs], {
//         opacity: 1,
//       });

//       // Horizontal scroll
//       gsap.to(track, {
//         xPercent: -80,
//         ease: "none",
//         scrollTrigger: {
//           // trigger: `#${sectionId}`,
//           trigger: root,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//         },
//       });

//       if (prefersReducedMotion()) {
//         ScrollTrigger.refresh();
//         return;
//       }

//       // Didi follows the road
//       const guide = root.querySelector(".road-guide");
//       const didi = root.querySelector(".didi-scooty");

//       if (guide && didi) {
//         const pathLength = guide.getTotalLength();

//         const updateDidi = (progress) => {
//           const distance = progress * pathLength;

//           const point = guide.getPointAtLength(distance);

//           // Calculate direction of travel
//           const previousPoint = guide.getPointAtLength(
//             Math.max(0, distance - 1),
//           );

//           const nextPoint = guide.getPointAtLength(
//             Math.min(pathLength, distance + 1),
//           );

//           const angle =
//             Math.atan2(
//               nextPoint.y - previousPoint.y,
//               nextPoint.x - previousPoint.x,
//             ) *
//             (180 / Math.PI);

//           gsap.set(didi, {
//             attr: {
//               transform: `translate(${point.x} ${point.y - 60}) rotate(${angle})`,
//             },
//           });
//         };

//         // Initial position
//         updateDidi(0);

//         // Use the same scroll range as the horizontal slides
//         ScrollTrigger.create({
//           trigger: root,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//           onUpdate: (self) => {
//             updateDidi(self.progress);
//           },
//         });
//       }

//       // Main heading animation
//       const head = root.querySelector(".industry-head");

//       if (head) {
//         const headSplit = new SplitText(head, {
//           type: "chars",
//         });

//         gsap.from(headSplit.chars, {
//           yPercent: () =>
//             (Math.random() < 0.5 ? 1 : -1) * (200 * Math.random()),
//           xPercent: () => 200 * Math.random(),
//           stagger: 0.1,
//           duration: 1,
//           ease: "back.out",
//           scrollTrigger: {
//             trigger: `#${sectionId}`,
//             start: "top top",
//             end: "20% top",
//             scrub: true,
//           },
//         });
//       }

//       // Individual slide animation timings
//       const triggers = [
//         {
//           image: [],
//           text: [],
//         },
//         {
//           image: ["0% top", "40% top"],
//           text: ["18% top", "5% top"],
//         },
//         {
//           image: ["25% top", "60% top"],
//           text: ["28% top", "32% top"],
//         },
//         {
//           image: ["60% top", "85% top"],
//           text: ["50% top", "50% top"],
//         },
//         {
//           image: ["55% top", "85% top"],
//           text: ["75% top", "70% top"],
//         },
//       ];

//       const travel = Math.max(0, translateX);
//       const imageScale = Math.max(1.4, 1 + (2 * travel) / 100);

//       cards.forEach((card, index) => {
//         const config = triggers[index];

//         if (!config) return;

//         // Heading reveal
//         const title = card.querySelector(".industry-title");

//         if (title) {
//           const titleSplit = new SplitText(title, {
//             type: "lines",
//             mask: "lines",
//           });

//           gsap.set([title, titleSplit.lines], {
//             lineHeight: 1.2,
//           });

//           gsap.from(titleSplit.lines, {
//             yPercent: 100,
//             stagger: 0.08,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               // trigger: `#${sectionId}`,
//               trigger: root,
//               start: config.text[0],
//               end: config.text[1],
//               toggleActions: "play none none reverse",
//               // markers: true,
//             },
//           });
//         }

//         // Paragraph reveal
//         const content = card.querySelectorAll(".industry-content");

//         content.forEach((paragraph) => {
//           const paragraphSplit = new SplitText(paragraph, {
//             type: "lines",
//             mask: "lines",
//           });

//           gsap.from(paragraphSplit.lines, {
//             yPercent: 100,
//             stagger: 0.08,
//             delay: 0.1,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               // trigger: `#${sectionId}`,
//               trigger: root,
//               start: config.text[0],
//               end: config.text[1],
//               toggleActions: "play none none reverse",
//             },
//           });
//         });

//         // Image movement
//         const image = card.querySelector(".industry-img");

//         if (image) {
//           gsap.fromTo(
//             image,
//             {
//               xPercent: -travel,
//               scale: imageScale,
//             },
//             {
//               xPercent: travel,
//               scale: imageScale,
//               ease: "none",
//               scrollTrigger: {
//                 // trigger: `#${sectionId}`,
//                 trigger: root,
//                 start: config.image[0],
//                 end: config.image[1],
//                 scrub: true,
//               },
//             },
//           );
//         }
//       });

//       ScrollTrigger.refresh();
//     }, root);

//     return () => ctx.revert();
//   }, [sectionId, translateX]);

//   return (
//     <section
//       ref={rootRef}
//       id={sectionId}
//       className="relative z-10 h-[800vh] w-screen max-[1025px]:h-auto max-[1025px]:py-[15%]"
//       style={{
//         backgroundColor: bgColor,
//         color: textColor,
//       }}
//     >
//       {/* <div className="sticky top-0 flex h-screen w-screen items-center overflow-hidden max-[1025px]:static max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:overflow-visible">
//         <div
//           className="industry-container flex w-fit flex-nowrap gap-(--card-gap) max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-[15vw]"
//           style={{
//             "--card-gap": `${cardGap}vw`,
//           }}
//         > */}
//       <div className="sticky top-0 flex h-screen w-screen items-center overflow-hidden max-[1025px]:static max-[1025px]:h-auto max-[1025px]:overflow-visible">
//         <div
//           className="industry-container flex flex-col lg:flex-row lg:w-fit flex-nowrap w-full "
//           style={
//             {
//               // gap: `${cardGap}vw`,
//             }
//           }
//         >
//           {/* starter */}
//           <div className="industry-card w-screen h-screen relative z-2000 bg-[#36445B]">
//             <div
//               id="content"
//               className="flex flex-col lg:flex-row w-full h-full justify-center items-center lg:px-10 px-4 gap-20 mt-40"
//             >
//               <img
//                 alt="Logo"
//                 src="/images/logo-blue.svg"
//                 className="w-1/2 h-auto object-contain z-200"
//               />
//               {/* <div className="flex h-full items-end z-200 py-20 pr-40">
//                 <h1 className="font-semibold text-3xl lg:text-4xl text-[#36445B]">
//                   Skincare for every kind of day
//                 </h1>
//               </div> */}
//             </div>
//             <div className="absolute inset-0 z-20 bg-linear-to-b from-transparent from-40% to-100% to-[#f5f0eb]" />
//             {/* bg-linear-to-t from-transparent from-0% to-80% to-[#36445B]  */}
//             <div className="absolute w-full h-screen top-0 z-10">
//               <Image
//                 fill
//                 src="/images/homepage/fullscreen.jpg"
//                 alt=""
//                 className="w-screen h-full object-cover object-[5%_50%]"
//               />
//             </div>
//           </div>

//           {/* SLIDE 01 */}

//           <article className="industry-card flex h-screen w-screen gap-[5vw] max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col-reverse ">
//             <div className="flex h-screen w-[50%] shrink-0 items-center justify-center overflow-hidden max-[1025px]:h-[70vh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img1.avif"
//                 alt="Burj Khalifa"
//                 className="industry-img h-screen w-auto max-w-none origin-center object-cover max-lg:h-full"
//               />
//             </div>

//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] pl-20 max-[1025px]:w-full max-[1025px]:pt-0 max-[1025px]:pl-0 lg:px-20">
//               <div className="flex flex-col gap-[4vh]">
//                 <h3 className="industry-title text-6xl leading-[1.3] max-lg:text-3xl">
//                   We believe good skincare is about understanding what your skin
//                   needs and giving it just that.
//                 </h3>

//                 {/* <div className="max-w-3/4 space-y-[1.5vw]">
//                   <p className="industry-content">
//                     Burj Khalifa represents the highest standard of luxury
//                     living in Dubai, combining iconic architecture, unmatched
//                     skyline views, and an address that carries global prestige.
//                   </p>

//                   <p className="industry-content">
//                     From ultra-premium residences to a location at the heart of
//                     Downtown Dubai, the property offers immediate access to
//                     luxury retail, fine dining, and a lifestyle defined by
//                     exclusivity, convenience, and long-term value.
//                   </p>
//                 </div> */}
//               </div>
//             </div>
//           </article>

//           {/* SLIDE 02 */}

//           <article className="industry-card flex h-screen w-screen gap-[5vw] max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col-reverse justify-between bg-[#f5f0eb] text-[#36445B] lg:pl-20">
//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%]">
//               <div className="flex flex-col gap-[4vh]">
//                 {/* <h3 className="industry-title text-[4em] leading-[1.3] max-[1025px]:text-[7.5vw]">
//                   Palm Jumeirah
//                 </h3> */}

//                 <div className=" space-y-[1.5vw] text-xl mt-4">
//                   <p className="industry-content">
//                     Skincare was becoming increasingly complicated. Too many
//                     steps, too many products and too many things to keep up
//                     with.
//                   </p>
//                   <p className="industry-content text-3xl font-semibold">
//                     We felt it didn&apos;t have to be this way.
//                   </p>

//                   <p className="industry-content">
//                     Every product should have a purpose, every formula should
//                     solve a specific problem, and everything else should be kept
//                     to a minimum.{" "}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex h-screen w-[60vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:h-[70vh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img2.avif"
//                 alt="Mineral Sunscreen"
//                 className="industry-img h-screen w-fit max-w-none origin-center object-cover"
//               />
//             </div>
//           </article>

//           {/* SLIDE 03 */}

//           <article className="industry-card flex h-screen w-screen gap-[5vw] max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col-reverse bg-[#f5f0eb] text-[#36445B] justify-between lg:pl-20">
//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%]">
//               <div className="flex flex-col gap-[4vh]">
//                 {/* <h3 className="industry-title text-[4em] leading-[1.3] max-[1025px]:text-[7.5vw]">
//                   Dubai Marina
//                 </h3> */}

//                 <div className=" space-y-[1.5vw] text-2xl mt-2">
//                   <p className="industry-content">
//                     When we thought about where to begin with{" "}
//                     <span className="font-bold w-fit">Cloudy Day,</span>{" "}
//                     sunscreen felt like the obvious place.
//                   </p>

//                   <p className="industry-content">
//                     No unnecessary fuss. No overcomplicating things. Just good
//                     sunscreen, in a bottle you&apos;ll want to carry everywhere.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex h-screen w-[50vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:h-[70vh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img3.avif"
//                 alt="Sunscreen in a Car while Driving"
//                 className="industry-img h-screen w-auto max-w-none origin-center object-cover"
//               />
//             </div>
//           </article>

//           {/* SLIDE 04 */}

//           <article className="industry-card flex h-screen w-screen gap-[5vw] max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col-reverse lg:pl-20 bg-[#f5f0eb] text-[#36445B]">
//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%]">
//               <div className="flex flex-col gap-[4vh] justify-between">
//                 <h3 className="industry-title text-3xl leading-[1.3] lg:text-6xl font-semibold">
//                   Because sometimes, doing one thing well is enough.
//                 </h3>
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   whileInView={{ opacity: 1 }}
//                   transition={{
//                     duration: 0.7,
//                     delay: 1.2,
//                     ease: [0.645, 0.045, 0.355, 1],
//                   }}
//                   className=""
//                 >
//                   <Link
//                     href={"/preorder"}
//                     alt="pre order"
//                     className="bg-[#36445B] px-8 py-2.5 text-[#f5f0eb] w-fit translate-x-2 rounded-lg hover:text-[#36445B] hover:bg-[#f5f0eb] transition-all duration-300 ease-out hover:underline underline-offset-4 "
//                   >
//                     Preorder now
//                   </Link>
//                 </motion.div>

//                 {/* <div className="max-w-3/4 space-y-[1.5vw]">
//                   <p className="industry-content">
//                     Dubai Creek Harbour is emerging as one of the city's most
//                     future-ready residential destinations, offering refined
//                     waterfront living with a strong focus on design,
//                     accessibility, and long-term growth.
//                   </p>

//                   <p className="industry-content">
//                     With its master-planned ecosystem, premium residences, and
//                     strong development vision, the district is positioned as a
//                     next-generation address for buyers seeking both lifestyle
//                     and appreciation potential.
//                   </p>
//                 </div> */}
//               </div>
//             </div>

//             <div className="flex h-screen w-[50vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:h-[70vh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img4.avif"
//                 alt="Sunscreen Mineral and Hybrid"
//                 className="industry-img h-screen w-auto max-w-none origin-center object-cover"
//               />
//             </div>
//           </article>
//         </div>
//       </div>

//       {/* ROAD + DIDI */}
//       <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-100 w-[120vw] overflow-visible">
//         <svg
//           viewBox="0 0 1719 265"
//           xmlns="http://www.w3.org/2000/svg"
//           className="block h-auto w-full overflow-visible"
//         >
//           {/* Your original road artwork */}
//           <image
//             href="/images/homepage/road.svg"
//             x="0"
//             y="0"
//             width="1719"
//             height="265"
//             preserveAspectRatio="none"
//           />

//           {/* Invisible continuous movement path */}
//           <path
//             className="road-guide"
//             d={roadPath}
//             fill="none"
//             stroke="transparent"
//             strokeWidth="1"
//           />

//           {/* Didi */}
//           <g className="didi-scooty" transform="translate(3 160)">
//             <image
//               href="/images/homepage/didi.svg"
//               x="-110"
//               y="-65"
//               width="220"
//               height="130"
//               preserveAspectRatio="xMidYMid meet"
//               className="scale-75"
//             />
//           </g>
//         </svg>
//       </div>
//     </section>
//   );
// }

// version 3
// "use client";

// import gsap from "gsap";
// import ScrollTrigger from "gsap/dist/ScrollTrigger";
// import { SplitText } from "gsap/dist/SplitText";
// import Link from "next/link";
// import React, { useEffect, useId, useRef } from "react";
// import { motion } from "motion/react";
// import Image from "next/image";

// gsap.registerPlugin(ScrollTrigger, SplitText);

// // Stops the address-bar show/hide on mobile from re-measuring every trigger
// ScrollTrigger.config({ ignoreMobileResize: true });

// function prefersReducedMotion() {
//   return (
//     window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
//   );
// }

// export default function HorizontalFeatureReveal({
//   bgColor = "#36445B",
//   textColor = "#f5f0eb",
//   translateX = 30,
//   cardGap = 5,
// }) {
//   const rootRef = useRef(null);
//   const uid = useId().replace(/:/g, "");
//   const sectionId = `feature-reveal-${uid}`;

//   const roadPath = `
//     M 3 160
//     C 8 143 11 133 16 126
//     C 28 108 40 102 55 102
//     C 85 101 112 111 151 112
//     C 184 113 218 101 248 99
//     C 270 99 287 106 294 116
//     C 308 126 320 143 329 152
//     C 350 178 375 207 400 221
//     C 430 240 462 251 491 254
//     C 522 260 554 262 585 261
//     C 620 260 650 253 677 245
//     C 710 235 739 221 763 207
//     C 794 188 822 164 845 142
//     C 865 123 890 108 916 96
//     C 946 84 980 78 1010 74
//     C 1040 71 1075 68 1106 66
//     C 1140 63 1175 58 1201 53
//     C 1225 47 1240 40 1257 31
//     C 1280 19 1307 12 1335 9
//     C 1365 5 1398 3 1428 3
//     C 1475 3 1522 7 1568 11
//     C 1615 16 1661 22 1707 29
//     L 1718 31
//   `;

//   useEffect(() => {
//     const root = rootRef.current;
//     if (!root) return;

//     // matchMedia handles resize / rotation: it reverts one setup and builds the other
//     const mm = gsap.matchMedia();

//     /* ------------------------------------------------------------------ */
//     /* DESKTOP (> 1025px) — unchanged                                      */
//     /* ------------------------------------------------------------------ */
//     mm.add("(min-width: 1026px)", () => {
//       const track = root.querySelector(".industry-container");
//       const cards = root.querySelectorAll(".industry-card");
//       const images = root.querySelectorAll(".industry-img");
//       const headings = root.querySelectorAll(".industry-title");
//       const paragraphs = root.querySelectorAll(".industry-content");

//       gsap.set([...images, ...headings, ...paragraphs], {
//         opacity: 1,
//       });

//       // Horizontal scroll
//       gsap.to(track, {
//         xPercent: -80,
//         ease: "none",
//         scrollTrigger: {
//           trigger: root,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//         },
//       });

//       if (prefersReducedMotion()) {
//         ScrollTrigger.refresh();
//         return;
//       }

//       // Didi follows the road
//       const guide = root.querySelector(".road-guide");
//       const didi = root.querySelector(".didi-scooty");

//       if (guide && didi) {
//         const pathLength = guide.getTotalLength();

//         const updateDidi = (progress) => {
//           const distance = progress * pathLength;
//           const point = guide.getPointAtLength(distance);

//           const previousPoint = guide.getPointAtLength(
//             Math.max(0, distance - 1),
//           );
//           const nextPoint = guide.getPointAtLength(
//             Math.min(pathLength, distance + 1),
//           );

//           const angle =
//             Math.atan2(
//               nextPoint.y - previousPoint.y,
//               nextPoint.x - previousPoint.x,
//             ) *
//             (180 / Math.PI);

//           gsap.set(didi, {
//             attr: {
//               transform: `translate(${point.x} ${point.y - 60}) rotate(${angle})`,
//             },
//           });
//         };

//         updateDidi(0);

//         ScrollTrigger.create({
//           trigger: root,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//           onUpdate: (self) => {
//             updateDidi(self.progress);
//           },
//         });
//       }

//       // Main heading animation
//       const head = root.querySelector(".industry-head");

//       if (head) {
//         const headSplit = new SplitText(head, {
//           type: "chars",
//         });

//         gsap.from(headSplit.chars, {
//           yPercent: () =>
//             (Math.random() < 0.5 ? 1 : -1) * (200 * Math.random()),
//           xPercent: () => 200 * Math.random(),
//           stagger: 0.1,
//           duration: 1,
//           ease: "back.out",
//           scrollTrigger: {
//             trigger: `#${sectionId}`,
//             start: "top top",
//             end: "20% top",
//             scrub: true,
//           },
//         });
//       }

//       // Individual slide animation timings
//       const triggers = [
//         {
//           image: [],
//           text: [],
//         },
//         {
//           image: ["0% top", "40% top"],
//           text: ["18% top", "5% top"],
//         },
//         {
//           image: ["25% top", "60% top"],
//           text: ["28% top", "32% top"],
//         },
//         {
//           image: ["60% top", "85% top"],
//           text: ["50% top", "50% top"],
//         },
//         {
//           image: ["55% top", "85% top"],
//           text: ["75% top", "70% top"],
//         },
//       ];

//       const travel = Math.max(0, translateX);
//       const imageScale = Math.max(1.4, 1 + (2 * travel) / 100);

//       cards.forEach((card, index) => {
//         const config = triggers[index];

//         if (!config) return;

//         // Heading reveal
//         const title = card.querySelector(".industry-title");

//         if (title) {
//           const titleSplit = new SplitText(title, {
//             type: "lines",
//             mask: "lines",
//           });

//           gsap.set([title, titleSplit.lines], {
//             lineHeight: 1.2,
//           });

//           gsap.from(titleSplit.lines, {
//             yPercent: 100,
//             stagger: 0.08,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: root,
//               start: config.text[0],
//               end: config.text[1],
//               toggleActions: "play none none reverse",
//             },
//           });
//         }

//         // Paragraph reveal
//         const content = card.querySelectorAll(".industry-content");

//         content.forEach((paragraph) => {
//           const paragraphSplit = new SplitText(paragraph, {
//             type: "lines",
//             mask: "lines",
//           });

//           gsap.from(paragraphSplit.lines, {
//             yPercent: 100,
//             stagger: 0.08,
//             delay: 0.1,
//             duration: 0.7,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: root,
//               start: config.text[0],
//               end: config.text[1],
//               toggleActions: "play none none reverse",
//             },
//           });
//         });

//         // Image movement
//         const image = card.querySelector(".industry-img");

//         if (image) {
//           gsap.fromTo(
//             image,
//             {
//               xPercent: -travel,
//               scale: imageScale,
//             },
//             {
//               xPercent: travel,
//               scale: imageScale,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: root,
//                 start: config.image[0],
//                 end: config.image[1],
//                 scrub: true,
//               },
//             },
//           );
//         }
//       });

//       ScrollTrigger.refresh();
//     });

//     /* ------------------------------------------------------------------ */
//     /* MOBILE / TABLET PORTRAIT (<= 1025px)                                */
//     /* Normal vertical scroll, per-element reveals, image parallax,        */
//     /* fixed road with Didi riding along it.                               */
//     /* ------------------------------------------------------------------ */
//     mm.add("(max-width: 1025px)", () => {
//       const road = root.querySelector(".road-wrap");
//       const svg = root.querySelector(".road-svg");
//       const guide = root.querySelector(".road-guide");
//       const didi = root.querySelector(".didi-scooty");

//       // The road is position: fixed, so only show it while this section is on screen
//       if (road) {
//         gsap.set(road, { autoAlpha: 0 });

//         ScrollTrigger.create({
//           trigger: root,
//           start: "top bottom",
//           end: "bottom bottom",
//           onToggle: (self) => {
//             gsap.to(road, {
//               autoAlpha: self.isActive ? 1 : 0,
//               duration: 0.3,
//               overwrite: true,
//             });
//           },
//           onRefresh: (self) => {
//             gsap.set(road, { autoAlpha: self.isActive ? 1 : 0 });
//           },
//         });
//       }

//       if (prefersReducedMotion()) return;

//       // Didi rides the road. The road is wider than the screen,
//       // so the svg pans sideways to keep Didi in view.
//       if (guide && didi && svg) {
//         const pathLength = guide.getTotalLength();
//         const VIEW_W = 1719;
//         let svgW = svg.getBoundingClientRect().width;

//         const updateDidi = (progress) => {
//           const distance = progress * pathLength;
//           const point = guide.getPointAtLength(distance);
//           const previousPoint = guide.getPointAtLength(
//             Math.max(0, distance - 1),
//           );
//           const nextPoint = guide.getPointAtLength(
//             Math.min(pathLength, distance + 1),
//           );

//           const angle =
//             Math.atan2(
//               nextPoint.y - previousPoint.y,
//               nextPoint.x - previousPoint.x,
//             ) *
//             (180 / Math.PI);

//           gsap.set(didi, {
//             attr: {
//               transform: `translate(${point.x} ${point.y - 60}) rotate(${angle})`,
//             },
//           });

//           // Keep Didi near the centre of the screen, never exposing the road's edges
//           const maxPan = Math.max(0, (svgW - window.innerWidth) / 2);
//           const didiX = (point.x / VIEW_W) * svgW;
//           gsap.set(svg, {
//             x: gsap.utils.clamp(-maxPan, maxPan, svgW / 2 - didiX),
//           });
//         };

//         updateDidi(0);

//         ScrollTrigger.create({
//           trigger: root,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//           onRefresh: (self) => {
//             svgW = svg.getBoundingClientRect().width;
//             updateDidi(self.progress);
//           },
//           onUpdate: (self) => updateDidi(self.progress),
//         });
//       }

//       // Text reveals — each title / paragraph animates when it scrolls into view.
//       // autoSplit re-splits lines if the width changes (rotation, etc.)
//       const slides = root.querySelectorAll("article.industry-card");

//       slides.forEach((slide) => {
//         const textEls = [
//           ...slide.querySelectorAll(".industry-title"),
//           ...slide.querySelectorAll(".industry-content"),
//         ];

//         textEls.forEach((el) => {
//           SplitText.create(el, {
//             type: "lines",
//             mask: "lines",
//             autoSplit: true,
//             onSplit(self) {
//               return gsap.from(self.lines, {
//                 yPercent: 100,
//                 stagger: 0.08,
//                 duration: 0.7,
//                 ease: "power2.out",
//                 scrollTrigger: {
//                   trigger: el,
//                   start: "top 85%",
//                   toggleActions: "play none none reverse",
//                 },
//               });
//             },
//           });
//         });

//         // Image parallax inside its fixed-height frame
//         slide.querySelectorAll(".industry-img").forEach((img) => {
//           gsap.fromTo(
//             img,
//             { yPercent: -8, scale: 1.2 },
//             {
//               yPercent: 8,
//               scale: 1.2,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: img.parentElement,
//                 start: "top bottom",
//                 end: "bottom top",
//                 scrub: true,
//               },
//             },
//           );
//         });
//       });
//     });

//     return () => mm.revert();
//   }, [sectionId, translateX]);

//   useEffect(() => {
//     window.dispatchEvent(new Event("resize"));
//   }, []);

//   return (
//     <section
//       ref={rootRef}
//       id={sectionId}
//       className="relative z-10 h-[800vh] w-screen max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:overflow-x-clip"
//       style={{
//         backgroundColor: bgColor,
//         color: textColor,
//       }}
//     >
//       <div className="sticky top-0 flex h-screen w-screen items-center overflow-hidden max-[1025px]:static max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:overflow-visible z-20">
//         <div className="industry-container flex w-full flex-col flex-nowrap min-[1026px]:w-fit min-[1026px]:flex-row">
//           {/* starter slide */}
//           <div className="industry-card relative z-2000 h-screen w-screen bg-[#36445B] max-[1025px]:h-svh max-[1025px]:w-full ">
//             <div className="absolute top-0 z-10 h-screen w-full max-[1025px]:h-full">
//               <video
//                 src="https://idea-behind.b-cdn.net/cloudy-day/website-bg-video.mp4"
//                 alt="Cloudy Day Homepage Video"
//                 autoPlay
//                 muted
//                 loop
//                 className="h-full w-screen object-cover object-[5%_50%]"
//               />
//             </div>
//           </div>

//           {/* SLIDE 01 */}

//           <article className="industry-card flex h-screen w-screen gap-[5vw] max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
//             <div className="flex h-screen w-[50%] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img1.avif"
//                 alt="Burj Khalifa"
//                 className="industry-img h-screen w-auto max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
//               />
//             </div>

//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] pl-20 min-[1026px]:px-20 max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:py-12">
//               <div className="flex flex-col gap-[4vh]">
//                 <h3 className="industry-title text-6xl leading-[1.3] max-lg:text-3xl">
//                   We believe good skincare is about understanding what your skin
//                   needs and giving it just that.
//                 </h3>
//               </div>
//             </div>
//           </article>

//           {/* SLIDE 02 */}

//           <article className="industry-card flex h-screen w-screen justify-between gap-[5vw] bg-[#f5f0eb] text-[#36445B] min-[1026px]:pl-20 max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:py-12">
//               <div className="flex flex-col gap-[4vh]">
//                 <div className="mt-4 space-y-[1.5vw] text-xl max-[1025px]:mt-0 max-[1025px]:space-y-5">
//                   <p className="industry-content">
//                     Skincare was becoming increasingly complicated. Too many
//                     steps, too many products and too many things to keep up
//                     with.
//                   </p>
//                   <p className="industry-content text-3xl font-semibold max-[1025px]:text-2xl">
//                     We felt it didn&apos;t have to be this way.
//                   </p>

//                   <p className="industry-content">
//                     Every product should have a purpose, every formula should
//                     solve a specific problem, and everything else should be kept
//                     to a minimum.{" "}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex h-screen w-[60vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img2.avif"
//                 alt="Mineral Sunscreen"
//                 className="industry-img h-screen w-fit max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
//               />
//             </div>
//           </article>

//           {/* SLIDE 03 */}

//           <article className="industry-card flex h-screen w-screen justify-between gap-[5vw] bg-[#f5f0eb] text-[#36445B] min-[1026px]:pl-20 max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:py-12">
//               <div className="flex flex-col gap-[4vh]">
//                 <div className="mt-2 space-y-[1.5vw] text-2xl max-[1025px]:mt-0 max-[1025px]:space-y-5 max-[1025px]:text-xl">
//                   <p className="industry-content">
//                     When we thought about where to begin with{" "}
//                     <span className="w-fit font-bold">Cloudy Day,</span>{" "}
//                     sunscreen felt like the obvious place.
//                   </p>

//                   <p className="industry-content">
//                     No unnecessary fuss. No overcomplicating things. Just good
//                     sunscreen, in a bottle you&apos;ll want to carry everywhere.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex h-screen w-[50vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img3.avif"
//                 alt="Sunscreen in a Car while Driving"
//                 className="industry-img h-screen w-auto max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
//               />
//             </div>
//           </article>

//           {/* SLIDE 04 */}

//           <article className="industry-card flex h-screen w-screen gap-[5vw] bg-[#f5f0eb] text-[#36445B] min-[1026px]:pl-20 max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
//             <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:pt-12 max-[1025px]:pb-36">
//               <div className="flex flex-col justify-between gap-[4vh] max-[1025px]:gap-8">
//                 <h3 className="industry-title text-3xl leading-[1.3] font-semibold lg:text-6xl">
//                   Because sometimes, doing one thing well is enough.
//                 </h3>
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   whileInView={{ opacity: 1 }}
//                   transition={{
//                     duration: 0.7,
//                     delay: 1.2,
//                     ease: [0.645, 0.045, 0.355, 1],
//                   }}
//                   className=""
//                 >
//                   <Link
//                     href={"/preorder"}
//                     className="w-fit translate-x-2 rounded-lg bg-[#36445B] px-8 py-2.5 text-[#f5f0eb] underline-offset-4 transition-all duration-300 ease-out hover:bg-[#f5f0eb] hover:text-[#36445B] hover:underline max-[1025px]:inline-block max-[1025px]:translate-x-0 "
//                   >
//                     Preorder now
//                   </Link>
//                 </motion.div>
//               </div>
//             </div>

//             <div className="flex h-screen w-[50vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
//               <img
//                 src="/images/homepage/img4.avif"
//                 alt="Sunscreen Mineral and Hybrid"
//                 className="industry-img h-screen w-auto max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
//               />
//             </div>
//           </article>
//         </div>
//       </div>

//       {/* ROAD + DIDI */}
//       <div className="road-wrap fixed bottom-8 left-1/2 z-20 w-[120vw] -translate-x-1/2 overflow-visible max-[1025px]:w-[150vw]">
//         <svg
//           viewBox="0 0 1719 265"
//           xmlns="http://www.w3.org/2000/svg"
//           className="road-svg block h-auto w-full overflow-visible"
//         >
//           <image
//             href="/images/homepage/road.svg"
//             x="0"
//             y="0"
//             width="1719"
//             height="265"
//             preserveAspectRatio="none"
//           />

//           {/* Invisible continuous movement path */}
//           <path
//             className="road-guide"
//             d={roadPath}
//             fill="none"
//             stroke="transparent"
//             strokeWidth="1"
//           />

//           {/* Didi */}
//           <g className="didi-scooty" transform="translate(3 160)">
//             <image
//               href="/images/homepage/didi.svg"
//               x="-110"
//               y="-65"
//               width="220"
//               height="130"
//               preserveAspectRatio="xMidYMid meet"
//               className="scale-75"
//             />
//           </g>
//         </svg>
//       </div>
//     </section>
//   );
// }

// Version 4

"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { SplitText } from "gsap/dist/SplitText";
import Link from "next/link";
import React, { useEffect, useId, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import PreorderButton from "./PreorderButton";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Stops the address-bar show/hide on mobile from re-measuring every trigger
ScrollTrigger.config({ ignoreMobileResize: true });

function prefersReducedMotion() {
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
  );
}

/* -------------------------------------------------------------------------- */
/* ROAD + DIDI                                                                 */
/* One driver for desktop and mobile. All three phases are expressed as        */
/* [from, to] ranges of the scroll progress (0 → 1) of the trigger passed in.  */
/*   fadeIn  – road + Didi fade in                                             */
/*   ride    – Didi travels the full road (0% → 100% of the path)              */
/*   fadeOut – road + Didi fade out once the road is complete                  */
/* -------------------------------------------------------------------------- */

// Desktop: progress = the whole pinned horizontal scroll.
// The track is 5 slides wide, so the starter slide has fully left the screen at
// 1/4 of the way (0.25). That's where the ride starts.
const DESKTOP_ROAD_TIMING = {
  fadeIn: [0.25, 0.33],
  ride: [0.25, 1],
  fadeOut: [0.95, 0.99],
};

// Mobile: progress runs from "slide 01 enters the screen" to "section ends".
const MOBILE_ROAD_TIMING = {
  fadeIn: [0, 0.03],
  ride: [0, 1],
  fadeOut: [0.9, 0.99],
};

const clamp01 = gsap.utils.clamp(0, 1);
const ramp = (value, [from, to]) => clamp01((value - from) / (to - from));

function createRoadRide(root, scrollConfig, timing) {
  const road = root.querySelector(".road-wrap");
  const svg = root.querySelector(".road-svg");
  const guide = root.querySelector(".road-guide");
  const didi = root.querySelector(".didi-scooty");

  if (!road || !svg || !guide || !didi) return;

  const VIEW_W = 1719;
  const pathLength = guide.getTotalLength();
  let svgW = svg.getBoundingClientRect().width;

  const render = (progress) => {
    // Fade in at the start, fade out once the road is complete
    const alpha = Math.min(
      ramp(progress, timing.fadeIn),
      1 - ramp(progress, timing.fadeOut),
    );

    gsap.set(road, { autoAlpha: alpha });

    if (alpha === 0) return;

    // Didi along the path
    const distance = ramp(progress, timing.ride) * pathLength;
    const point = guide.getPointAtLength(distance);
    const previousPoint = guide.getPointAtLength(Math.max(0, distance - 1));
    const nextPoint = guide.getPointAtLength(
      Math.min(pathLength, distance + 1),
    );

    const angle =
      Math.atan2(nextPoint.y - previousPoint.y, nextPoint.x - previousPoint.x) *
      (180 / Math.PI);

    gsap.set(didi, {
      attr: {
        transform: `translate(${point.x} ${point.y - 50}) rotate(${angle})`,
      },
    });

    // The road is wider than the screen, so pan it to keep Didi near the
    // centre, without ever exposing the road's edges
    const viewportW = document.documentElement.clientWidth;
    const maxPan = Math.max(0, (svgW - viewportW) / 2);
    const didiX = (point.x / VIEW_W) * svgW;

    gsap.set(svg, {
      x: gsap.utils.clamp(-maxPan, maxPan, svgW / 2 - didiX),
    });
  };

  render(0);

  ScrollTrigger.create({
    ...scrollConfig,
    onRefresh: (self) => {
      svgW = svg.getBoundingClientRect().width;
      render(self.progress);
    },
    onUpdate: (self) => render(self.progress),
  });
}

export default function HorizontalFeatureReveal({
  bgColor = "#36445B",
  textColor = "#f5f0eb",
  translateX = 30,
  cardGap = 5,
}) {
  const videoRef = useRef();
  const rootRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const sectionId = `feature-reveal-${uid}`;

  const roadPath = `
    M 3 160
    C 8 143 11 133 16 126
    C 28 108 40 102 55 102
    C 85 101 112 111 151 112
    C 184 113 218 101 248 99
    C 270 99 287 106 294 116
    C 308 126 320 143 329 152
    C 350 178 375 207 400 221
    C 430 240 462 251 491 254
    C 522 260 554 262 585 261
    C 620 260 650 253 677 245
    C 710 235 739 221 763 207
    C 794 188 822 164 845 142
    C 865 123 890 108 916 96
    C 946 84 980 78 1010 74
    C 1040 71 1075 68 1106 66
    C 1140 63 1175 58 1201 53
    C 1225 47 1240 40 1257 31
    C 1280 19 1307 12 1335 9
    C 1365 5 1398 3 1428 3
    C 1475 3 1522 7 1568 11
    C 1615 16 1661 22 1707 29
    L 1718 31
  `;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // matchMedia handles resize / rotation: it reverts one setup and builds the other
    const mm = gsap.matchMedia();

    /* ------------------------------------------------------------------ */
    /* DESKTOP (> 1025px)                                                  */
    /* ------------------------------------------------------------------ */
    mm.add("(min-width: 1026px)", () => {
      const track = root.querySelector(".industry-container");
      const cards = root.querySelectorAll(".industry-card");
      const images = root.querySelectorAll(".industry-img");
      const headings = root.querySelectorAll(".industry-title");
      const paragraphs = root.querySelectorAll(".industry-content");

      gsap.set([...images, ...headings, ...paragraphs], {
        opacity: 1,
      });

      // Horizontal scroll
      gsap.to(track, {
        xPercent: -80,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      if (prefersReducedMotion()) {
        // Decorative only: keep the road hidden when motion is reduced
        const road = root.querySelector(".road-wrap");
        if (road) gsap.set(road, { autoAlpha: 0 });

        ScrollTrigger.refresh();
        return;
      }

      // Road + Didi: appear after the starter slide, ride, then fade out
      createRoadRide(
        root,
        {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
        },
        DESKTOP_ROAD_TIMING,
      );

      // Main heading animation
      const head = root.querySelector(".industry-head");

      if (head) {
        const headSplit = new SplitText(head, {
          type: "chars",
        });

        gsap.from(headSplit.chars, {
          yPercent: () =>
            (Math.random() < 0.5 ? 1 : -1) * (200 * Math.random()),
          xPercent: () => 200 * Math.random(),
          stagger: 0.1,
          duration: 1,
          ease: "back.out",
          scrollTrigger: {
            trigger: `#${sectionId}`,
            start: "top top",
            end: "20% top",
            scrub: true,
          },
        });
      }

      // Individual slide animation timings
      const triggers = [
        {
          image: [],
          text: [],
        },
        {
          image: ["0% top", "40% top"],
          text: ["18% top", "5% top"],
        },
        {
          image: ["25% top", "60% top"],
          text: ["28% top", "32% top"],
        },
        {
          image: ["60% top", "85% top"],
          text: ["50% top", "50% top"],
        },
        {
          image: ["55% top", "85% top"],
          text: ["75% top", "70% top"],
        },
      ];

      const travel = Math.max(0, translateX);
      const imageScale = Math.max(1.4, 1 + (2 * travel) / 100);

      cards.forEach((card, index) => {
        const config = triggers[index];

        if (!config) return;

        // Heading reveal
        const title = card.querySelector(".industry-title");

        if (title) {
          const titleSplit = new SplitText(title, {
            type: "lines",
            mask: "lines",
          });

          gsap.set([title, titleSplit.lines], {
            lineHeight: 1.2,
          });

          gsap.from(titleSplit.lines, {
            yPercent: 100,
            stagger: 0.08,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: root,
              start: config.text[0],
              end: config.text[1],
              toggleActions: "play none none reverse",
            },
          });
        }

        // Paragraph reveal
        const content = card.querySelectorAll(".industry-content");

        content.forEach((paragraph) => {
          const paragraphSplit = new SplitText(paragraph, {
            type: "lines",
            mask: "lines",
          });

          gsap.from(paragraphSplit.lines, {
            yPercent: 100,
            stagger: 0.08,
            delay: 0.1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: root,
              start: config.text[0],
              end: config.text[1],
              toggleActions: "play none none reverse",
            },
          });
        });

        // Image movement
        const image = card.querySelector(".industry-img");

        if (image) {
          gsap.fromTo(
            image,
            {
              xPercent: -travel,
              scale: imageScale,
            },
            {
              xPercent: travel,
              scale: imageScale,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: config.image[0],
                end: config.image[1],
                scrub: true,
              },
            },
          );
        }
      });

      ScrollTrigger.refresh();
    });

    /* ------------------------------------------------------------------ */
    /* MOBILE / TABLET PORTRAIT (<= 1025px)                                */
    /* Normal vertical scroll, per-element reveals, image parallax,        */
    /* fixed road with Didi riding along it.                               */
    /* ------------------------------------------------------------------ */
    mm.add("(max-width: 1025px)", () => {
      if (prefersReducedMotion()) {
        // Decorative only: keep the road hidden when motion is reduced
        const road = root.querySelector(".road-wrap");
        if (road) gsap.set(road, { autoAlpha: 0 });
        return;
      }

      const slides = root.querySelectorAll("article.industry-card");

      // Road + Didi: appear once slide 01 starts entering (the starter is
      // scrolling away), ride to the end of the section, then fade out
      if (slides[0]) {
        createRoadRide(
          root,
          {
            trigger: slides[0],
            start: "top 85%",
            endTrigger: root,
            end: "bottom bottom",
          },
          MOBILE_ROAD_TIMING,
        );
      }

      // Text reveals — each title / paragraph animates when it scrolls into view.
      // autoSplit re-splits lines if the width changes (rotation, etc.)
      slides.forEach((slide) => {
        const textEls = [
          ...slide.querySelectorAll(".industry-title"),
          ...slide.querySelectorAll(".industry-content"),
        ];

        textEls.forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 100,
                stagger: 0.08,
                duration: 0.7,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  toggleActions: "play none none reverse",
                },
              });
            },
          });
        });

        // Image parallax inside its fixed-height frame
        slide.querySelectorAll(".industry-img").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.2 },
            {
              yPercent: 8,
              scale: 1.2,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });
    });

    return () => mm.revert();
  }, [sectionId, translateX]);

  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
          video.playsInline = true;
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      id={sectionId}
      className="relative z-10 h-[800vh] w-screen max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:overflow-x-clip"
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
    >
      <div className="sticky top-0 flex h-screen w-screen items-center overflow-hidden max-[1025px]:static max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:overflow-visible z-20">
        <div className="industry-container flex w-full flex-col flex-nowrap min-[1025px]:w-fit min-[1025px]:flex-row">
          {/* starter slide */}
          <div className="industry-card relative z-2000 h-screen w-screen bg-[#36445B] max-[1025px]:h-svh max-[1025px]:w-full ">
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-pulse z-30">
              <span>scroll</span>
            </div>

            {/* video div */}
            <div className="absolute top-0 h-screen w-full max-[1025px]:h-full">
              <video
                ref={videoRef}
                src="https://idea-behind.b-cdn.net/cloudy-day/website-bg-video.mp4"
                alt="Cloudy Day Homepage Video"
                autoPlay
                muted
                loop
                playsInline
                webkit-playsinline="true"
                disablePictureInPicture
                preload="auto"
                className="h-full w-screen object-cover object-[5%_50%]"
              />
            </div>

            {/* logo div */}
            <motion.div
              // initial={{ opacity: 0 }}
              // animate={{ opacity: show ? 1 : 0 }}
              // exit={{ opacity: 0 }}
              // transition={{ duration: 0.4, delay: 1 }}
              className="absolute inset-0 h-screen w-full bg-black/20 z-20 flex justify-center items-center"
            >
              <motion.img
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, delay: 1 }}
                src="/images/logo-cream.svg"
                alt=""
                className="lg:w-[50vw] w-[80vw] h-auto object-cover"
              />
            </motion.div>
          </div>

          {/* SLIDE 01 */}

          <article className="industry-card flex h-screen w-screen gap-[5vw] max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
            <div className="flex h-screen w-[50%] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
              <img
                src="/images/homepage/img1.avif"
                alt="Burj Khalifa"
                className="industry-img h-screen w-auto max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
              />
            </div>

            <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] pl-20 min-[1026px]:px-20 max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:py-12">
              <div className="flex flex-col gap-[4vh]">
                <h3 className="industry-title text-6xl leading-[1.3] max-lg:text-3xl">
                  We believe good skincare is about understanding what your skin
                  needs and giving it just that.
                </h3>
              </div>
            </div>
          </article>

          {/* SLIDE 02 */}

          <article className="industry-card flex h-screen w-screen justify-between gap-[5vw] bg-[#f5f0eb] text-[#36445B] min-[1026px]:pl-20 max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
            <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:py-12">
              <div className="flex flex-col gap-[4vh] bg-[#f5f0eb]">
                <div className="mt-4 space-y-[1.5vw] text-xl max-[1025px]:mt-0 max-[1025px]:space-y-5">
                  <p className="industry-content">
                    Skincare was becoming increasingly complicated. Too many
                    steps, too many products and too many things to keep up
                    with.
                  </p>
                  <p className="industry-content text-3xl font-semibold max-[1025px]:text-2xl">
                    We felt it didn&apos;t have to be this way.
                  </p>

                  <p className="industry-content">
                    Every product should have a{" "}
                    <span className="font-bold">purpose</span>, every formula
                    should solve a{" "}
                    <span className="font-bold">specific problem</span>, and
                    everything else should be{" "}
                    <span className="font-bold">kept to a minimum.</span>{" "}
                  </p>

                  <div className="industry-content flex flex-col justify-between items-start text-lg ">
                    <p className="industry-content mt-4">Pick your favourite</p>

                    <div className="flex flex-col md:flex-row justify-between md:gap-4 z-30">
                      <Link
                        href="/preorder/mineral"
                        className="industry-content mt-4 font-bold bg-[#87596A] px-4 py-1.5 rounded-full text-white hover:underline h-full text-nowrap"
                      >
                        Calm Mineral Sunscreen
                      </Link>
                      <Link
                        href="/preorder/hybrid"
                        className="industry-content mt-4 font-bold bg-[#36445B] px-4 py-1.5 rounded-full text-white hover:underline h-full text-nowrap"
                      >
                        Hybrid Matte Sunscreen
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex h-screen w-[60vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
              <img
                src="/images/homepage/both-products.avif"
                alt="Mineral Sunscreen"
                className="industry-img h-screen w-fit max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
              />
            </div>
          </article>

          {/* SLIDE 03 */}

          <article className="industry-card flex h-screen w-screen justify-between gap-[5vw] bg-[#f5f0eb] text-[#36445B] min-[1026px]:pl-20 max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
            <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:py-12">
              <div className="flex flex-col gap-[4vh]">
                <div className="mt-2 space-y-[1.5vw] text-2xl max-[1025px]:mt-0 max-[1025px]:space-y-5 max-[1025px]:text-xl">
                  <p className="industry-content">
                    When we thought about where to begin with{" "}
                    <span className="w-fit font-bold">Cloudy Day,</span>{" "}
                    sunscreen felt like the obvious place.
                  </p>

                  <p className="industry-content">
                    No unnecessary fuss. No overcomplicating things. Just good
                    sunscreen, in a bottle you&apos;ll want to carry everywhere.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex h-screen w-[50vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
              <img
                src="/images/homepage/img3.avif"
                alt="Sunscreen in a Car while Driving"
                className="industry-img h-screen w-auto max-w-none origin-left md:origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
              />
            </div>
          </article>

          {/* SLIDE 04 */}

          <article className="industry-card flex h-screen w-screen gap-[5vw] bg-[#f5f0eb] text-[#36445B] min-[1026px]:pl-20 max-[1025px]:h-auto max-[1025px]:w-full max-[1025px]:flex-col max-[1025px]:gap-0">
            <div className="flex w-[60%] flex-col gap-[5vh] pt-[12%] max-[1025px]:order-2 max-[1025px]:w-full max-[1025px]:px-5 max-[1025px]:pt-12 max-[1025px]:pb-36">
              <div className="flex flex-col justify-between gap-[4vh] max-[1025px]:gap-8">
                <h3 className="industry-title text-3xl leading-[1.3] font-semibold lg:text-6xl">
                  Because sometimes, doing one thing well is enough.
                </h3>
                {/* <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 1,
                    ease: [0.645, 0.045, 0.355, 1],
                  }}
                  className="w-fit translate-x-2 rounded-full bg-[#36445B] px-8 py-2 text-[#f5f0eb] underline-offset-3 transition-all duration-300 ease-out hover:bg-[#f5f0eb] hover:text-[#36445B] hover:underline max-lg:underline inline-block"
                >
                  <Link href={"/preorder"}>Preorder now</Link>
                </motion.div> */}
                <PreorderButton />
              </div>
            </div>

            <div className="flex h-screen w-[50vw] shrink-0 items-center justify-center overflow-hidden max-[1025px]:order-1 max-[1025px]:h-[70svh] max-[1025px]:w-full">
              <img
                src="/images/homepage/img4.avif"
                alt="Sunscreen Mineral and Hybrid"
                className="industry-img h-screen w-auto max-w-none origin-center object-cover max-[1025px]:h-full max-[1025px]:w-full"
              />
            </div>
          </article>
        </div>
      </div>

      {/* ROAD + DIDI
          Starts hidden (invisible opacity-0); the scroll driver fades it in
          after the starter slide and out again once the road is complete.
          The road is 150vw wide on every screen, so the svg pans sideways by
          up to 25vw each way to follow Didi. */}
      <div className="road-wrap invisible fixed bottom-8 left-1/2 z-20 w-[150vw] -translate-x-1/2 overflow-visible opacity-0 pointer-events-none">
        <svg
          viewBox="0 0 1719 265"
          xmlns="http://www.w3.org/2000/svg"
          className="road-svg block h-auto w-full overflow-visible"
        >
          <image
            href="/images/homepage/road.svg"
            x="0"
            y="0"
            width="1719"
            height="265"
            preserveAspectRatio="none"
          />

          {/* Invisible continuous movement path */}
          <path
            className="road-guide"
            d={roadPath}
            fill="none"
            stroke="transparent"
            strokeWidth="1"
          />

          {/* Didi */}
          <g className="didi-scooty" transform="translate(3 160)">
            <image
              href="/images/homepage/didi.svg"
              x="-110"
              y="-65"
              width="220"
              height="130"
              preserveAspectRatio="xMidYMid meet"
              className="md:scale-50 scale-90 max-md:-translate-y-6"
            />
          </g>
        </svg>
      </div>
    </section>
  );
}
