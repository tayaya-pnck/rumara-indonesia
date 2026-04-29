"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { VolumeX, Wifi, TreePine, Sparkles } from "lucide-react";
import { VIBE_FEATURES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  VolumeX,
  Wifi,
  TreePine,
  Sparkles,
};

export default function VibeSection() {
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
    <section id="vibe" ref={sectionRef} className="py-24 md:py-32 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-matcha font-medium tracking-wider uppercase text-sm mb-4">
              The Rumara Experience
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-espresso mb-6">
              Why People <span className="italic">Stay.</span>
            </h2>
            <p className="text-dark-roast/70 text-lg max-w-xl mx-auto">
              More than just great coffee — it&apos;s a sanctuary designed for
              productivity, comfort, and community.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VIBE_FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 * index,
                  ease: "easeOut",
                }}
                className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-default"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-matcha/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-matcha/10 flex items-center justify-center mb-6 group-hover:bg-matcha/20 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-matcha" />
                  </div>

                  <h3 className="font-playfair text-xl font-semibold text-espresso mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-dark-roast/60 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-matcha/20 via-matcha to-matcha/20 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}