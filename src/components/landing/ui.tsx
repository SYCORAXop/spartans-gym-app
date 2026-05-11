"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

/* ===== Scroll-triggered reveal wrapper ===== */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-80px" });

  const offsets = {
    up: { y: 60 },
    down: { y: -60 },
    left: { x: 60 },
    right: { x: -60 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offsets[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ===== Section heading ===== */

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const textAlign = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`mb-12 md:mb-16 ${textAlign}`}>
      {badge && (
        <Reveal delay={0}>
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-accent mb-4">
            ─── {badge} ───
          </span>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.05]">
          <span className="text-text-primary">{title}</span>
          {highlight && (
            <>
              <br />
              <span className="text-gradient-gold">{highlight}</span>
            </>
          )}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p
            className={`text-text-secondary text-base sm:text-lg mt-4 max-w-2xl leading-relaxed ${
              align === "center" ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ===== Container ===== */

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

/* ===== Stagger children ===== */

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ===== Divider line ===== */

export function SectionDivider() {
  return (
    <div className="w-full flex justify-center py-2">
      <div className="w-20 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    </div>
  );
}
