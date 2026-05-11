import { Camera, Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center font-display font-black text-bg-primary text-lg">
                S
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-wider text-text-primary">
                  SPARTANS
                </span>
                <span className="block text-[9px] tracking-[0.2em] text-text-muted uppercase -mt-0.5">
                  Hardcore & Fitness
                </span>
              </div>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              Dombivli&apos;s premium hardcore gym. Building warriors since 2017.
            </p>
            <div className="flex gap-3">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-text-muted hover:text-accent hover:bg-accent/10 transition-all"
              >
                <Camera size={16} />
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-text-muted hover:text-accent hover:bg-accent/10 transition-all"
              >
                <Phone size={16} />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-text-muted hover:text-accent hover:bg-accent/10 transition-all"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-4">
              More
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.slice(5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/admin/login" className="text-text-muted text-sm hover:text-accent transition-colors">
                  Admin Login
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-4">
              Visit Us
            </h4>
            <div className="space-y-3 text-sm text-text-muted">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-accent shrink-0 mt-0.5" />
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-accent shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-accent transition-colors">
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-accent shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-accent transition-colors text-xs">
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs text-center sm:text-left">
            © {new Date().getFullYear()} SPARTANS Hardcore & Fitness. All rights reserved.
          </p>
          <a
            href="#hero"
            className="flex items-center gap-1.5 text-text-muted text-xs hover:text-accent transition-colors"
          >
            Back to top
            <ArrowUp size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
