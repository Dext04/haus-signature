"use client";

import { motion } from "framer-motion";

const projects = [
  { title: "Casa Bianchi", type: "Full Interior", location: "Coral Gables", span: "col-span-2 row-span-2" },
  { title: "The Riviera Suite", type: "Kitchen & Bath", location: "Key Biscayne", span: "col-span-1 row-span-1" },
  { title: "Palazzo Moderno", type: "Complete Renovation", location: "Miami Beach", span: "col-span-1 row-span-2" },
  { title: "Villa Serena", type: "Outdoor Living", location: "Coconut Grove", span: "col-span-1 row-span-1" },
  { title: "The Penthouse", type: "Luxury Condo", location: "Brickell", span: "col-span-2 row-span-1" },
  { title: "Estate Milano", type: "Historic Restoration", location: "Fisher Island", span: "col-span-1 row-span-1" },
];

export default function BentoPortfolio() {
  return (
    <section id="portfolio" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="w-12 h-[1px] bg-champagne mx-auto mb-6" />
          <p className="text-champagne text-xs font-medium tracking-[0.3em] uppercase mb-4">
            Selected Works
          </p>
          <h2 className="text-4xl md:text-5xl font-extralight text-charcoal">
            Our <span className="italic font-light text-champagne">Portfolio</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] md:auto-rows-[250px] gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`group relative ${project.span} rounded-lg overflow-hidden cursor-pointer bg-charcoal`}
            >
              {/* Pattern background */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(197,160,89,0.15) 0%, transparent 50%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 50%, rgba(197,160,89,0.2) 0%, transparent 70%)",
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                <div className="text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-champagne text-xs tracking-[0.2em] uppercase mb-2">
                    {project.type}
                  </p>
                  <h3 className="text-white text-xl font-light">{project.title}</h3>
                  <p className="text-white/40 text-sm mt-1">{project.location}</p>
                </div>
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-charcoal/80 to-transparent group-hover:opacity-0 transition-opacity duration-500">
                <h3 className="text-white text-lg font-light">{project.title}</h3>
                <p className="text-white/40 text-xs tracking-wider uppercase">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
