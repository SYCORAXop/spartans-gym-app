"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal, SectionHeading, Container, staggerContainer, staggerItem } from "./ui";

const FACILITIES = [
  {
    title: "Strength Zone",
    desc: "Power racks, Olympic barbells, plate-loaded machines, dumbbells up to 50kg",
    image: "/images/equipment-zone.png",
    stats: "12+ Stations",
  },
  {
    title: "CrossFit Arena",
    desc: "Battle ropes, tractor tires, sledgehammers, pull-up rigs, kettlebells",
    image: "/images/training-area.png",
    stats: "Full Rig Setup",
  },
  {
    title: "Cardio Deck",
    desc: "Commercial treadmills, ellipticals, spin bikes, rowing machines",
    image: "/images/cardio-floor.png",
    stats: "8+ Machines",
  },
  {
    title: "Training Floor",
    desc: "TRX suspension, resistance bands, medicine balls, agility ladders",
    image: "/images/gallery-interior.png",
    stats: "Open Layout",
  },
];

export default function Facilities() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="facilities" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="World-Class Facilities"
          title="BUILT FOR"
          highlight="WARRIORS"
          subtitle="Every square foot of SPARTANS is designed for one purpose: maximum results. No gimmicks, no distractions — just raw, unfiltered training excellence."
        />

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid md:grid-cols-2 gap-6"
        >
          {FACILITIES.map((facility, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-text-primary mb-1">
                      {facility.title}
                    </h3>
                    <p className="text-text-muted text-sm max-w-xs leading-relaxed">
                      {facility.desc}
                    </p>
                  </div>
                  <span className="text-accent font-display font-bold text-sm tracking-wider shrink-0 ml-4 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
                    {facility.stats}
                  </span>
                </div>
              </div>

              {/* Hover border */}
              <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-accent/20 transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
