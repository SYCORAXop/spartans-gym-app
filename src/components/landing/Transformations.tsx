"use client";

import { ArrowRight } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";
import { CONTACT_INFO } from "@/lib/constants";

const STORIES = [
  {
    name: "Aditya S.",
    before: "92 kg",
    after: "74 kg",
    duration: "6 months",
    quote: "SPARTANS didn't just change my body — it changed my life. The discipline I built here carries into everything I do.",
    metric: "-18 kg",
  },
  {
    name: "Sneha P.",
    before: "78 kg",
    after: "66 kg",
    duration: "5 months",
    quote: "Coach Priya designed a plan that fit perfectly around my work schedule. I've never felt stronger or more confident.",
    metric: "-12 kg",
  },
  {
    name: "Rajesh G.",
    before: "Beginner",
    after: "Deadlift 160kg",
    duration: "8 months",
    quote: "The CrossFit zone is incredible. Battle ropes, tire flips — my strength doubled. This gym is the real deal.",
    metric: "2× Strength",
  },
];

export default function Transformations() {
  return (
    <section id="transformations" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="Transformation Stories"
          title="REAL PEOPLE"
          highlight="REAL RESULTS"
          subtitle="These aren't stock photos — these are our warriors. Real members. Real sweat. Real transformations."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {STORIES.map((story, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div className="group relative rounded-2xl bg-bg-card border border-white/5 hover:border-accent/20 transition-all duration-500 p-6 sm:p-8 h-full flex flex-col">
                {/* Metric badge */}
                <div className="w-fit px-4 py-2 rounded-xl bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 mb-5">
                  <span className="font-display text-2xl font-black text-accent">{story.metric}</span>
                </div>

                {/* Before → After */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1 p-3 rounded-lg bg-bg-secondary text-center">
                    <p className="text-[10px] uppercase tracking-wider text-text-muted">Before</p>
                    <p className="font-display text-sm font-bold text-text-primary mt-0.5">{story.before}</p>
                  </div>
                  <ArrowRight size={16} className="text-accent shrink-0" />
                  <div className="flex-1 p-3 rounded-lg bg-accent/10 border border-accent/20 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-accent">After</p>
                    <p className="font-display text-sm font-bold text-accent mt-0.5">{story.after}</p>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-text-secondary text-sm leading-relaxed italic flex-1 mb-5">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-display font-bold text-accent">
                      {story.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{story.name}</p>
                      <p className="text-xs text-text-muted">{story.duration}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} className="text-accent text-xs">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal delay={0.5}>
          <div className="text-center mt-12">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I want to start my transformation at SPARTANS.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-bold rounded-xl hover:shadow-xl hover:shadow-accent/25 hover:scale-105 transition-all"
            >
              Start Your Transformation
              <ArrowRight size={18} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
