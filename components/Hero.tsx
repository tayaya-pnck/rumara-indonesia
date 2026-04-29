"use client";

import { motion } from "framer-motion";
import { MessageCircle, Menu, ChevronDown } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export default function Hero() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-matcha/10 blur-3xl animate-float"
        />
        <div
          className="absolute bottom-40 right-20 w-40 h-40 rounded-full bg-crema/10 blur-3xl animate-float-delayed"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass">
            <span className="w-2 h-2 rounded-full bg-matcha animate-pulse" />
            <span className="text-sm text-white/90 font-medium tracking-wide">
              Now Open in Bone, South Sulawesi
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Where Great Ideas{" "}
          <span className="italic text-matcha">Brew.</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Experience Bone&apos;s highest-rated coffee, pure matcha, and the perfect
          atmosphere for your focus.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 bg-matcha text-dark-roast font-semibold rounded-full transition-all duration-300 glow-matcha hover:bg-matcha/90 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Order via WhatsApp</span>
          </a>

          <a
            href="#menu"
            className="group flex items-center gap-3 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105"
          >
            <Menu className="w-5 h-5" />
            <span>View Menu</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <a
          href="#vibe"
          className="flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Discover</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}