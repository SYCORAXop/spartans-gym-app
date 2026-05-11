"use client";

import Image from "next/image";
import { Shield, Award, Users, Dumbbell } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";

const VALUES = [
  { icon: Shield, title: "Hardcore Mindset", desc: "No shortcuts. No excuses. Just results." },
  { icon: Award, title: "K11 Certified", desc: "All trainers hold nationally recognized certifications." },
  { icon: Users, title: "Truly Unisex", desc: "A welcoming space for every gender and fitness level." },
  { icon: Dumbbell, title: "Premium Equipment", desc: "Commercial-grade machines from leading global brands." },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-bg-primary relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Image */}
          <Reveal direction="left">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <Image
                  src="/images/training-area.png"
                  alt="SPARTANS Training Area"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-transparent" />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 sm:bottom-8 sm:right-[-2rem] glass-strong rounded-2xl p-5 glow-accent">
                <div className="font-display text-3xl font-black text-accent">8+</div>
                <div className="text-text-muted text-sm">Years of<br />Excellence</div>
              </div>
              {/* Accent border */}
              <div className="absolute top-4 left-4 right-4 bottom-4 rounded-2xl border border-accent/10 pointer-events-none" />
            </div>
          </Reveal>

          {/* Right — Content */}
          <div>
            <SectionHeading
              badge="Our Story"
              title="MORE THAN"
              highlight="A GYM"
              subtitle="SPARTANS Hardcore & Fitness isn't just a place to work out — it's a brotherhood. Founded with a mission to build discipline, strength, and warrior mentality in every member who walks through our doors."
              align="left"
            />

            <Reveal delay={0.3}>
              <p className="text-text-muted text-sm leading-relaxed mb-8">
                Located in the heart of Dombivli East, we&apos;ve been transforming bodies and minds since 2017.
                With world-class equipment, K11-certified trainers, and an unmatched atmosphere of intensity,
                SPARTANS is where ordinary people become extraordinary.
              </p>
            </Reveal>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {VALUES.map((item, i) => (
                <Reveal key={i} delay={0.3 + i * 0.1}>
                  <div className="group p-4 rounded-xl bg-bg-card border border-white/5 hover:border-accent/20 transition-all duration-300 hover:bg-bg-elevated">
                    <item.icon
                      size={22}
                      className="text-accent mb-3 group-hover:scale-110 transition-transform"
                    />
                    <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-1">
                      {item.title}
                    </h4>
                    <p className="text-text-muted text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
