"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-black">
      <motion.img
        src="/images/hero-iphone.png"
        alt="Réparation iPhone"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ scale, y }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />
    </section>
  );
}
