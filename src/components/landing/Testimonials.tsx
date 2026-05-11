"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { SectionHeading, Container, Reveal } from "./ui";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoplay]);

  const go = (dir: number) => {
    setAutoplay(false);
    setActive((p) => (p + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="Testimonials"
          title="WORDS FROM"
          highlight="OUR WARRIORS"
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="text-center w-full"
              >
                {/* Quote icon */}
                <Quote size={40} className="text-accent/20 mx-auto mb-6" />

                {/* Text */}
                <p className="text-text-primary text-lg sm:text-xl md:text-2xl leading-relaxed font-light italic mb-8">
                  &ldquo;{TESTIMONIALS[active].text}&rdquo;
                </p>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: TESTIMONIALS[active].rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-accent fill-accent" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-display font-bold text-accent">
                    {TESTIMONIALS[active].name[0]}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-text-primary">{TESTIMONIALS[active].name}</p>
                    <p className="text-xs text-accent">{TESTIMONIALS[active].transformation}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full bg-bg-card border border-white/10 flex items-center justify-center text-text-muted hover:border-accent/30 hover:text-accent transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setActive(i); setAutoplay(false); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active ? "w-6 bg-accent" : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full bg-bg-card border border-white/10 flex items-center justify-center text-text-muted hover:border-accent/30 hover:text-accent transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
