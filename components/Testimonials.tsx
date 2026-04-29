"use client";

import { Star, Quote, MapPin, Clock, Navigation } from "lucide-react";
import { TESTIMONIALS, ADDRESS, OPERATING_HOURS, GOOGLE_MAPS_URL } from "@/lib/constants";

export default function Testimonials() {
  const reviews = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-24 md:py-32 px-6 bg-espresso relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(141,180,142,0.3) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(141,180,142,0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-matcha fill-matcha"
                />
              ))}
            </div>
            <span className="text-matcha font-bold text-xl ml-2">4.9</span>
            <span className="text-white/60 text-sm ml-1">/ 5 rating</span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            What People <span className="italic text-matcha">Say.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Join hundreds of satisfied customers who make Rumara their favorite spot.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-espresso to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-espresso to-transparent z-20 pointer-events-none" />

          <div className="overflow-hidden scrollbar-hide">
            <div className="flex gap-6 animate-scroll">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-[350px] bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
                >
                  <Quote className="w-10 h-10 text-matcha/50 mb-4" />

                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-matcha fill-matcha"
                      />
                    ))}
                  </div>

                  <p className="text-white/90 text-sm leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full bg-cover bg-center"
                      style={{ backgroundImage: `url('${review.avatar}')` }}
                    />
                    <div>
                      <p className="text-white font-medium">{review.name}</p>
                      <p className="text-white/50 text-xs">Verified Customer</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-dark-roast relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-roast via-dark-roast/95 to-dark-roast" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
              Visit Us Today.
            </h3>
            <p className="text-white/60">
              Experience the warmth and aroma of Rumara Indonesia.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-matcha/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-matcha" />
              </div>
              <div>
                <p className="text-white font-medium mb-1">Address</p>
                <p className="text-white/60 text-sm">{ADDRESS}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-matcha/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-matcha" />
              </div>
              <div>
                <p className="text-white font-medium mb-1">Operating Hours</p>
                <p className="text-white/60 text-sm">{OPERATING_HOURS}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-matcha text-dark-roast font-semibold rounded-full transition-all duration-300 glow-matcha hover:bg-matcha/90"
            >
              <Navigation className="w-5 h-5" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="font-playfair text-2xl text-white/80 mb-2">Rumara Indonesia</p>
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Rumara Indonesia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}