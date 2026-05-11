"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { SectionHeading, Container, Reveal } from "./ui";

const GALLERY_IMAGES = [
  { src: "/images/hero-bg.png", alt: "Gym Interior Overview", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/equipment-zone.png", alt: "Dumbbell Rack", span: "" },
  { src: "/images/cardio-floor.png", alt: "Cardio Zone", span: "" },
  { src: "/images/training-area.png", alt: "CrossFit Arena", span: "md:col-span-2" },
  { src: "/images/gallery-interior.png", alt: "Training Floor", span: "" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-bg-primary relative overflow-hidden">
      <Container>
        <SectionHeading
          badge="Gallery"
          title="INSIDE THE"
          highlight="ARENA"
          subtitle="Step inside SPARTANS and see what makes us different. Premium equipment, world-class atmosphere, warrior energy."
        />

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <button
                onClick={() => setLightbox(i)}
                className={`group relative rounded-xl overflow-hidden aspect-square ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-bg-primary/0 group-hover:bg-bg-primary/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn
                    size={24}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[80vh] w-full aspect-video rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY_IMAGES[lightbox].src}
                alt={GALLERY_IMAGES[lightbox].alt}
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
