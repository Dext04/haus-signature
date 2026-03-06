"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone } from "lucide-react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(197,160,89,0.08)_0%,_transparent_60%)]" />

      {/* Marble texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(197,160,89,0.1) 0%, transparent 40%)",
        }}
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Gold line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-champagne mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-champagne text-sm font-medium tracking-[0.3em] uppercase mb-6"
        >
          Luxury Remodeling &bull; Miami
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl text-white font-extralight leading-[1.05] tracking-tight mb-8"
        >
          Crafting Miami&apos;s
          <br />
          Most <span className="italic font-light text-champagne">Prestigious</span>
          <br />
          Residences
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-white/40 text-lg font-light max-w-xl mx-auto mb-12"
        >
          Where European craftsmanship meets Miami&apos;s most distinguished addresses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="tel:+1XXXXXXXXXX"
            className="inline-flex items-center justify-center gap-3 bg-champagne text-charcoal font-medium px-10 py-4 tracking-wider text-sm uppercase hover:bg-champagne-light transition-colors"
          >
            <Phone className="w-4 h-4" />
            Schedule Consultation
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center gap-3 border border-white/15 text-white font-light px-10 py-4 tracking-wider text-sm uppercase hover:bg-white/5 transition-colors"
          >
            View Portfolio
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
