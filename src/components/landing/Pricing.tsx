"use client";

import { Check, Star, Flame } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";
import { MEMBERSHIP_PLANS, CONTACT_INFO } from "@/lib/constants";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="Membership Plans"
          title="INVEST IN"
          highlight="YOUR BODY"
          subtitle="Flexible plans designed for every warrior — from beginners to elite athletes. No hidden fees, no lock-in contracts."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {MEMBERSHIP_PLANS.map((plan, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div
                className={`relative rounded-2xl p-[1px] h-full ${
                  plan.popular
                    ? "bg-gradient-to-b from-accent via-accent/40 to-accent/10"
                    : "bg-white/5"
                }`}
              >
                <div className="relative rounded-2xl bg-bg-card h-full p-6 sm:p-8 flex flex-col">
                  {/* Popular badge */}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-accent to-accent-light rounded-full flex items-center gap-1.5">
                      <Star size={12} className="text-bg-primary" />
                      <span className="text-xs font-bold text-bg-primary tracking-wider uppercase">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Plan name */}
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider text-text-primary mt-2">
                    {plan.name}
                  </h3>
                  <p className="text-text-muted text-sm mb-4">{plan.duration}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-text-muted text-lg">₹</span>
                      <span className="font-display text-4xl sm:text-5xl font-black text-text-primary">
                        {plan.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="text-text-muted text-xs mt-1">
                      ₹{plan.pricePerMonth.toLocaleString("en-IN")}/month
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <Check size={16} className="text-accent shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I'm interested in the ${plan.name} plan (${plan.duration} - ₹${plan.price}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 rounded-xl font-bold text-sm text-center transition-all duration-300 block ${
                      plan.popular
                        ? "bg-gradient-to-r from-accent to-accent-light text-bg-primary hover:shadow-xl hover:shadow-accent/25 hover:scale-[1.02]"
                        : "bg-white/5 text-text-primary border border-white/10 hover:border-accent/30 hover:bg-white/10"
                    }`}
                  >
                    {plan.popular ? "Choose Warrior" : `Choose ${plan.name}`}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Trust note */}
        <Reveal delay={0.5}>
          <p className="text-center text-text-muted text-sm mt-10">
            💪 All plans include full gym access · No registration fees · Cancel anytime
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
