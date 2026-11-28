"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

const partnerLogos = [
  "chaville.png",
  "generali.png",
  "happyend.jpg",
  "harmonie.png",
  "lilly.jpg",
  "maison.png",
  "malakoff.jpeg",
  "mercer.png",
  "mgen.jpg",
  "mma.jpg",
  "mnt.png",
  "ouihelp.png",
  "umr.png",
  "1001vies.png",
];

const midpoint = Math.ceil(partnerLogos.length / 2);
const firstRowLogos = partnerLogos.slice(0, midpoint);
const secondRowLogos = partnerLogos.slice(midpoint);

export function PartnersSection() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, amount: 0.5 });

  return (
    <section className="py-16 overflow-hidden bg-white mt-10 mb-10">
      <div className="container mx-auto px-4 mb-6">
        <motion.h2
          ref={titleRef}
          className="text-4xl text-center mb-6 font-agrandir"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          Nous avons eu des projets ensemble
        </motion.h2>
      </div>

      {/* First row of logos */}
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee flex items-center space-x-4 py-2">
          {firstRowLogos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center bg-white p-4 sm:p-6 rounded-lg shadow-xs w-[160px] sm:w-[220px] h-[80px] sm:h-[100px]"
            >
              <Image
                src={`/images/partnerslogo/${logo}`}
                alt={logo.split(".")[0]}
                width={160}
                height={70}
                className="h-auto w-auto max-w-[120px] sm:max-w-[160px] max-h-[50px] sm:max-h-[70px] object-contain"
              />
            </div>
          ))}
        </div>
        <div
          className="animate-marquee flex items-center space-x-4 py-2"
          aria-hidden="true"
        >
          {firstRowLogos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center bg-white p-4 sm:p-6 rounded-lg shadow-xs w-[160px] sm:w-[220px] h-[80px] sm:h-[100px]"
            >
              <Image
                src={`/images/partnerslogo/${logo}`}
                alt={logo.split(".")[0]}
                width={160}
                height={70}
                className="h-auto w-auto max-w-[120px] sm:max-w-[160px] max-h-[50px] sm:max-h-[70px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Second row of logos - moving in opposite direction */}
      <div className="relative flex overflow-x-hidden group mt-8">
        <div className="animate-marquee-reverse flex items-center space-x-4 py-2">
          {secondRowLogos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center bg-white p-4 sm:p-6 rounded-lg shadow-xs w-[160px] sm:w-[220px] h-[80px] sm:h-[100px]"
            >
              <Image
                src={`/images/partnerslogo/${logo}`}
                alt={logo.split(".")[0]}
                width={160}
                height={70}
                className="h-auto w-auto max-w-[120px] sm:max-w-[160px] max-h-[50px] sm:max-h-[70px] object-contain"
              />
            </div>
          ))}
        </div>
        <div
          className="animate-marquee-reverse flex items-center space-x-4 py-2"
          aria-hidden="true"
        >
          {secondRowLogos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center bg-white p-4 sm:p-6 rounded-lg shadow-xs w-[160px] sm:w-[220px] h-[80px] sm:h-[100px]"
            >
              <Image
                src={`/images/partnerslogo/${logo}`}
                alt={logo.split(".")[0]}
                width={160}
                height={70}
                className="h-auto w-auto max-w-[120px] sm:max-w-[160px] max-h-[50px] sm:max-h-[70px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
