"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-12 h-[1px] bg-champagne mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-extralight mb-6">
            Begin Your <span className="italic font-light text-champagne">Transformation</span>
          </h2>
          <p className="text-charcoal-light/50 text-lg font-light mb-12 max-w-lg mx-auto">
            Schedule a private consultation with our design team. Every great
            home begins with a conversation.
          </p>
          <a
            href="tel:+1XXXXXXXXXX"
            className="inline-flex items-center gap-3 bg-champagne text-charcoal font-medium px-12 py-5 tracking-wider text-sm uppercase hover:bg-champagne-light transition-colors"
          >
            <Phone className="w-4 h-4" />
            Request Private Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
