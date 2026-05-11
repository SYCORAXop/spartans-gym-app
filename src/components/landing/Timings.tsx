"use client";

import { Clock, Sun, Moon, Calendar } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";
import { GYM_TIMINGS } from "@/lib/constants";

export default function Timings() {
  return (
    <section id="timings" className="section-padding bg-bg-secondary relative overflow-hidden">
      <Container>
        <SectionHeading
          badge="Operating Hours"
          title="WHEN THE"
          highlight="GYM CALLS"
          subtitle="We open early for the warriors and stay late for the hustlers."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Weekdays */}
          <Reveal>
            <div className="rounded-2xl bg-bg-card border border-white/5 p-6 sm:p-8 hover:border-accent/20 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Calendar size={22} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wider text-text-primary">
                    {GYM_TIMINGS.weekdays.label}
                  </h3>
                </div>
              </div>
              <div className="space-y-4">
                {GYM_TIMINGS.weekdays.slots.map((slot, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-bg-secondary">
                    {i === 0 ? (
                      <Sun size={18} className="text-amber-400 shrink-0" />
                    ) : (
                      <Moon size={18} className="text-blue-400 shrink-0" />
                    )}
                    <div>
                      <p className="text-xs text-text-muted">{slot.name}</p>
                      <p className="font-display text-lg font-bold text-text-primary tracking-wider">
                        {slot.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Sunday */}
          <Reveal delay={0.15}>
            <div className="rounded-2xl bg-bg-card border border-white/5 p-6 sm:p-8 hover:border-accent/20 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Clock size={22} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wider text-text-primary">
                    {GYM_TIMINGS.sunday.label}
                  </h3>
                </div>
              </div>
              <div className="space-y-4">
                {GYM_TIMINGS.sunday.slots.map((slot, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-bg-secondary">
                    <Sun size={18} className="text-amber-400 shrink-0" />
                    <div>
                      <p className="text-xs text-text-muted">{slot.name}</p>
                      <p className="font-display text-lg font-bold text-text-primary tracking-wider">
                        {slot.time}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="p-3 rounded-xl bg-warning/5 border border-warning/10 mt-4">
                  <p className="text-xs text-warning">
                    ⚡ Sunday evening closed for maintenance & recovery
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
