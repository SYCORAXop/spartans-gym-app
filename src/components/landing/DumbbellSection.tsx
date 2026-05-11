"use client";

import Image from "next/image";
import { Reveal, Container } from "./ui";

const DUMBBELLS = [
  { weight: "5-15 kg", label: "Light", desc: "Warm-ups & toning" },
  { weight: "17.5-25 kg", label: "Medium", desc: "Hypertrophy & strength" },
  { weight: "27.5-40 kg", label: "Heavy", desc: "Power & mass" },
  { weight: "42.5-50 kg", label: "Beast", desc: "Elite lifting" },
];

export default function DumbbellSection() {
  return (
    <section className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/4 rounded-full blur-[120px]" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Content */}
          <div>
            <Reveal>
              <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-accent mb-4">
                ─── Iron Paradise ───
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight leading-[1.05] mb-4">
                <span className="text-text-primary">DUMBBELLS THAT</span>
                <br />
                <span className="text-gradient-gold">MEAN BUSINESS</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-text-secondary text-base leading-relaxed mb-8 max-w-md">
                Our dumbbell rack goes from 5kg to 50kg — hex dumbbells, rubber-coated, 
                competition-grade. Whether you&apos;re warming up or maxing out,
                we&apos;ve got the iron.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {DUMBBELLS.map((d, i) => (
                <Reveal key={i} delay={0.3 + i * 0.08}>
                  <div className="p-4 rounded-xl bg-bg-card border border-white/5 hover:border-accent/20 transition-colors group">
                    <div className="font-display text-2xl font-black text-accent mb-1 group-hover:scale-105 transition-transform">
                      {d.weight}
                    </div>
                    <div className="font-display text-xs font-bold uppercase tracking-wider text-text-primary">
                      {d.label}
                    </div>
                    <div className="text-text-muted text-xs mt-1">{d.desc}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right — Image */}
          <Reveal direction="right">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <Image
                  src="/images/equipment-zone.png"
                  alt="SPARTANS Dumbbell Rack"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-bg-primary/50 via-transparent to-transparent" />
              </div>
              {/* Decorative accent corner */}
              <div className="absolute -top-3 -right-3 w-20 h-20 border-t-2 border-r-2 border-accent/30 rounded-tr-2xl pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 w-20 h-20 border-b-2 border-l-2 border-accent/30 rounded-bl-2xl pointer-events-none" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
