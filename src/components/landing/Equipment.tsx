"use client";

import { Dumbbell, Zap, Heart, Target, ChevronRight } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";
import { EQUIPMENT_CATEGORIES } from "@/lib/constants";

export default function Equipment() {
  return (
    <section id="equipment" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[180px]" />

      <Container>
        <SectionHeading
          badge="Equipment Arsenal"
          title="WEAPONS OF"
          highlight="MASS CONSTRUCTION"
          subtitle="From Olympic barbells to battle ropes — every piece of equipment is commercial-grade, meticulously maintained, and ready for war."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EQUIPMENT_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="group relative p-6 rounded-2xl bg-bg-card border border-white/5 hover:border-accent/20 transition-all duration-500 h-full hover:bg-bg-elevated hover:-translate-y-1">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors group-hover:scale-110 transition-transform duration-300">
                    <Icon size={28} className="text-accent" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold uppercase tracking-wider text-text-primary mb-2">
                    {cat.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-muted text-sm leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  {/* Feature list */}
                  <ul className="space-y-2">
                    {cat.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-text-secondary text-xs">
                        <ChevronRight size={12} className="text-accent shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Bottom glow on hover */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/40 transition-all duration-500" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
