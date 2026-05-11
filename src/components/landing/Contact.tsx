"use client";

import { MapPin, Phone, Mail, Camera, Clock, Send, MessageCircle } from "lucide-react";
import { Reveal, SectionHeading, Container } from "./ui";
import { CONTACT_INFO, GYM_TIMINGS } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="Contact Us"
          title="READY TO"
          highlight="BEGIN?"
          subtitle="Visit us, call us, or drop a message. Your transformation is one step away."
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left — Info */}
          <div className="space-y-5">
            {/* Address */}
            <Reveal>
              <div className="flex items-start gap-4 p-5 rounded-xl bg-bg-card border border-white/5 hover:border-accent/20 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-1">Address</h4>
                  <p className="text-text-muted text-sm leading-relaxed">{CONTACT_INFO.address}</p>
                  <p className="text-accent text-xs mt-1">📍 {CONTACT_INFO.landmark}</p>
                </div>
              </div>
            </Reveal>

            {/* Phone */}
            <Reveal delay={0.1}>
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-start gap-4 p-5 rounded-xl bg-bg-card border border-white/5 hover:border-accent/20 transition-colors block">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-1">Phone</h4>
                  <p className="text-text-secondary text-sm">{CONTACT_INFO.phone}</p>
                </div>
              </a>
            </Reveal>

            {/* Email */}
            <Reveal delay={0.15}>
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-start gap-4 p-5 rounded-xl bg-bg-card border border-white/5 hover:border-accent/20 transition-colors block">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-1">Email</h4>
                  <p className="text-text-secondary text-sm">{CONTACT_INFO.email}</p>
                </div>
              </a>
            </Reveal>

            {/* Social + Timings Row */}
            <div className="grid grid-cols-2 gap-4">
              <Reveal delay={0.2}>
                <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-bg-card border border-white/5 hover:border-accent/20 transition-colors">
                  <Camera size={20} className="text-accent" />
                  <div>
                    <p className="text-xs text-text-muted">Instagram</p>
                    <p className="text-sm text-text-primary font-medium">@spartans.g</p>
                  </div>
                </a>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-bg-card border border-white/5">
                  <Clock size={20} className="text-accent" />
                  <div>
                    <p className="text-xs text-text-muted">Mon–Sat</p>
                    <p className="text-sm text-text-primary font-medium">5:30AM–10PM</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right — Map + CTA */}
          <div className="space-y-5">
            <Reveal direction="right">
              <div className="rounded-2xl overflow-hidden border border-white/5 aspect-[4/3]">
                <iframe
                  src={CONTACT_INFO.googleMaps}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) brightness(0.8) contrast(1.1)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SPARTANS Gym Location"
                />
              </div>
            </Reveal>

            {/* CTA buttons */}
            <Reveal delay={0.2} direction="right">
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I'd like to know more about SPARTANS Gym.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-bold text-sm rounded-xl hover:shadow-xl hover:shadow-accent/25 hover:scale-[1.02] transition-all"
                >
                  <MessageCircle size={16} />
                  WhatsApp Us
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=Spartans+Hardcore+Fitness+Gym+Dombivli+East`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-4 bg-white/5 border border-white/10 text-text-primary font-bold text-sm rounded-xl hover:border-accent/30 transition-all"
                >
                  <MapPin size={16} />
                  Get Directions
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
