"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WA_NUMBER = "6285377897696";
const WA_MESSAGE = encodeURIComponent(
  "Halo, saya tertarik dengan informasi kamar di Kost Ginta."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export default function FloatingWhatsApp() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, scale: 0.5, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 1.2,
      }}
    >
      <motion.a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat via WhatsApp dengan Kost Ginta"
        className="flex items-center gap-3 bg-[#25D366] text-white rounded-full shadow-2xl px-5 py-3.5 font-semibold text-sm tracking-wide"
        whileHover={{
          scale: 1.07,
          boxShadow: "0 20px 40px rgba(37, 211, 102, 0.45)",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        {/* Pulse ring */}
        <span className="relative flex h-5 w-5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-30" />
          <span className="relative inline-flex items-center justify-center h-5 w-5">
            <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
          </span>
        </span>
        <span>Chat Sekarang</span>
      </motion.a>
    </motion.div>
  );
}
