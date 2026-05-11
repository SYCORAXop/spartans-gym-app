"use client";

import { Award, Clock, Users } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";
import { TRAINERS, CONTACT_INFO } from "@/lib/constants";

export default function PersonalTraining() {
  return (
    <section id="trainers" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="Personal Trainers"
          title="TRAIN WITH"
          highlight="THE BEST"
          subtitle="Our K11-certified trainers don't just count reps — they engineer transformations. Personalized plans, relentless motivation, guaranteed results."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TRAINERS.map((trainer, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div className="group relative rounded-2xl bg-bg-card border border-white/5 hover:border-accent/20 transition-all duration-500 overflow-hidden h-full">
                {/* Top accent line */}
                <div className="h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0 group-hover:via-accent-light transition-colors" />

                <div className="p-6 sm:p-8">
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <span className="font-display text-2xl font-black text-accent">
                      {trainer.name.split(" ")[1]?.[0] || "T"}
                    </span>
                  </div>

                  {/* Name & Spec */}
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider text-text-primary mb-1">
                    {trainer.name}
                  </h3>
                  <p className="text-accent text-sm font-medium mb-3">{trainer.specialization}</p>

                  {/* Bio */}
                  <p className="text-text-muted text-sm leading-relaxed mb-5">{trainer.bio}</p>

                  {/* Meta */}
                  <div className="space-y-2.5 mb-6">
                    <div className="flex items-center gap-2 text-text-secondary text-xs">
                      <Clock size={13} className="text-text-muted" />
                      {trainer.experience} experience
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert, j) => (
                        <span
                          key={j}
                          className="flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/10"
                        >
                          <Award size={10} />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I'd like to train with ${trainer.name}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-text-primary text-sm font-semibold text-center hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 block"
                  >
                    Train with {trainer.name.split(" ")[1]}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
