"use client";

import { motion } from "framer-motion";
import { Home, Bath, ChefHat, Palette, TreePine, Building2 } from "lucide-react";

const services = [
  { icon: Home, title: "Complete Home Renovation", desc: "End-to-end transformation of your residence with European design sensibility." },
  { icon: Bath, title: "Luxury Bathrooms", desc: "Spa-inspired retreats featuring Italian stone and bespoke fixtures." },
  { icon: ChefHat, title: "Chef's Kitchens", desc: "Professional-grade kitchens designed for both function and aesthetic perfection." },
  { icon: Palette, title: "Interior Design", desc: "Curated color palettes, textures, and furnishings for cohesive luxury living." },
  { icon: TreePine, title: "Outdoor Living", desc: "Resort-style pools, summer kitchens, and landscaped entertainment areas." },
  { icon: Building2, title: "Condo Renovation", desc: "High-rise luxury transformations in Brickell, South Beach, and Key Biscayne." },
];

export default function Services() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="w-12 h-[1px] bg-champagne mx-auto mb-6" />
          <p className="text-champagne text-xs font-medium tracking-[0.3em] uppercase mb-4">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-extralight">
            Signature <span className="italic font-light text-champagne">Services</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center py-10 px-6 border border-transparent hover:border-champagne/20 transition-all duration-500"
            >
              <service.icon className="w-8 h-8 text-champagne mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-lg font-medium mb-3">{service.title}</h3>
              <p className="text-charcoal-light/60 text-sm font-light leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
