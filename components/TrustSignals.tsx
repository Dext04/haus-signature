"use client";

import { motion } from "framer-motion";
import { Star, Award, Shield, Gem } from "lucide-react";

export default function TrustSignals() {
  return (
    <section className="py-28 px-6 bg-charcoal">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-12 h-[1px] bg-champagne mx-auto mb-6" />
          <p className="text-champagne text-xs tracking-[0.3em] uppercase mb-8">
            The Platinum Standard in Remodeling
          </p>

          {/* Rating display */}
          <div className="flex justify-center items-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-6 h-6 ${s <= 4 ? "text-champagne fill-champagne" : "text-champagne fill-champagne opacity-60"}`}
              />
            ))}
          </div>
          <p className="text-white/30 text-sm mb-16">
            4.6 &bull; Rated by Miami&apos;s most discerning homeowners
          </p>

          {/* Trust items */}
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Award, title: "Award-Winning Design", desc: "Recognized by Architectural Digest and Luxe Interiors" },
              { icon: Shield, title: "Licensed & Insured", desc: "Full state certification with comprehensive coverage" },
              { icon: Gem, title: "Premium Materials Only", desc: "Imported Italian marble, German hardware, hand-selected finishes" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <item.icon className="w-8 h-8 text-champagne mx-auto mb-5" />
                <h3 className="text-white text-lg font-light mb-2">{item.title}</h3>
                <p className="text-white/30 text-sm font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
