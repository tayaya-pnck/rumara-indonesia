"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Leaf, UtensilsCrossed } from "lucide-react";
import { MENU_ITEMS } from "@/lib/constants";

const icons = [Coffee, Leaf, UtensilsCrossed];

export default function MenuHighlights() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="py-24 md:py-32 px-6 bg-crema/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-matcha font-medium tracking-wider uppercase text-sm mb-4">
              Our Selection
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-espresso mb-6">
              Menu <span className="italic">Highlights.</span>
            </h2>
            <p className="text-dark-roast/70 text-lg max-w-xl mx-auto">
              Curated favorites crafted with passion, from bean to cup to plate.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{
                  duration: 0.7,
                  delay: 0.15 * index,
                  ease: "easeOut",
                }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <div className="glass rounded-full px-4 py-2">
                      <span className="text-white text-sm font-medium">
                        {item.priceRange}
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-full bg-matcha/90 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-dark-roast" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-playfair text-2xl font-semibold text-espresso mb-3">
                    {item.title}
                  </h3>
                  <p className="text-dark-roast/60 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="px-6 pb-6">
                  <button className="w-full py-3 rounded-full border-2 border-espresso/20 text-espresso font-medium text-sm hover:bg-espresso hover:text-white transition-all duration-300 group-hover:border-espresso">
                    View Full Menu
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}