"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SectionHeading, Container, Reveal } from "./ui";
import { FAQ_ITEMS } from "@/lib/constants";

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 0.06}>
      <div className="border-b border-white/5 last:border-0">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between py-5 text-left group"
        >
          <span className="text-text-primary font-medium text-sm sm:text-base pr-4 group-hover:text-accent transition-colors">
            {question}
          </span>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0"
          >
            <ChevronDown size={18} className={open ? "text-accent" : "text-text-muted"} />
          </motion.div>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-text-muted text-sm leading-relaxed pb-5">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/3 rounded-full blur-[150px]" />

      <Container>
        <SectionHeading
          badge="FAQ"
          title="GOT"
          highlight="QUESTIONS?"
          subtitle="Everything you need to know before joining the SPARTANS family."
        />

        <div className="max-w-3xl mx-auto rounded-2xl bg-bg-card border border-white/5 p-6 sm:p-8">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} question={item.question} answer={item.answer} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
