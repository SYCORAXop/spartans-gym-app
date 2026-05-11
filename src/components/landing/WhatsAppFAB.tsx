"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export default function WhatsAppFAB() {
  return (
    <motion.a
      href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I'd like to know more about SPARTANS Gym.`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-pulse-ring" />

      {/* Button */}
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl shadow-[#25D366]/30 group-hover:scale-110 transition-transform">
        <MessageCircle size={26} className="text-white" />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 px-3 py-1.5 rounded-lg bg-bg-elevated text-text-primary text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 shadow-xl">
        Chat with us
        <div className="absolute -bottom-1 right-5 w-2 h-2 bg-bg-elevated border-b border-r border-white/10 rotate-45" />
      </div>
    </motion.a>
  );
}
