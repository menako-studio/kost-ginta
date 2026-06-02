"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  Wind,
  Wifi,
  ShowerHead,
  Flame,
  Tv,
  BookOpen,
  Lock,
  Car,
  Zap,
  Droplets,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

// ─── Constants ─────────────────────────────────────────────────────────────
const WA_NUMBER = "6285377897696";
const WA_MESSAGE = encodeURIComponent(
  "Halo, saya tertarik dengan informasi kamar di Kost Ginta."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

// ─── Animation Variants ────────────────────────────────────────────────────
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
  }),
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

// ─── Data ──────────────────────────────────────────────────────────────────
const amenities = [
  { icon: Wind, label: "AC Split", desc: "Pendingin ruangan pribadi di setiap kamar" },
  { icon: ShowerHead, label: "Kamar Mandi Dalam", desc: "Bathroom pribadi, tidak berbagi" },
  { icon: Wifi, label: "WiFi Cepat", desc: "Internet unlimited, stabil untuk WFH & kuliah" },
  { icon: Flame, label: "Water Heater", desc: "Air hangat siap pakai kapan saja" },
  { icon: Tv, label: "TV Kabel", desc: "Hiburan lengkap di kamar Anda" },
  { icon: BookOpen, label: "Meja Belajar", desc: "Ruang kerja nyaman dan fungsional" },
  { icon: Lock, label: "Keamanan 24 Jam", desc: "CCTV dan akses kunci pintu pribadi" },
  { icon: Car, label: "Parkir Kendaraan", desc: "Area parkir motor aman di dalam" },
  { icon: Zap, label: "Listrik Termasuk", desc: "Token listrik sudah termasuk dalam harga" },
  { icon: Droplets, label: "Air Bersih", desc: "Sumber air bersih PDAM tanpa gangguan" },
];

const landmarks = [
  { place: "RSUD Palembang Bari", distance: "±1.2 km", category: "Rumah Sakit" },
  { place: "Pasar 9/10 Ulu", distance: "±0.4 km", category: "Pusat Perbelanjaan" },
  { place: "Kampus STIK Bina Husada", distance: "±1.8 km", category: "Universitas" },
  { place: "Jembatan Ampera", distance: "±2.5 km", category: "Landmark Kota" },
  { place: "Transmart Palembang", distance: "±3.0 km", category: "Mall" },
  { place: "Halte BRT Transmusi", distance: "±0.3 km", category: "Transportasi Umum" },
];

const highlights = [
  "Lingkungan tenang & aman",
  "Cocok untuk mahasiswa & profesional muda",
  "Kontrak fleksibel bulanan",
  "Pemilik responsif & berpengalaman",
];

// ─── Page ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* ── NAVBAR ───────────────────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-7 h-7 rounded-md bg-slate-900 flex items-center justify-center">
              <span className="text-white text-xs font-bold">KG</span>
            </span>
            <span className="font-semibold text-slate-900 tracking-tight">Kost Ginta</span>
          </Link>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-cta"
            className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-slate-700 transition-colors duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            Hubungi Kami
          </a>
        </div>
      </header>

      {/* ── HERO SECTION ─────────────────────────────────────────────── */}
      <section
        id="hero"
        aria-label="Hero – Kost Ginta Palembang"
        className="relative pt-16 min-h-screen flex items-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-room.jpg"
            alt="Kamar Kost Ginta – Modern, Bersih, Nyaman di Palembang"
            fill
            priority
            quality={90}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} custom={0}>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-4 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Kamar Tersedia Sekarang
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={fadeInUp}
              custom={1}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight"
            >
              Kamar Kost{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                Nyaman & Modern
              </span>{" "}
              di Palembang
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeInUp}
              custom={2}
              className="text-slate-300 text-lg leading-relaxed max-w-lg"
            >
              Kost eksklusif di Seberang Ulu I — AC, kamar mandi dalam, WiFi
              cepat, dan lingkungan aman. Tempat tinggal terbaik untuk
              mahasiswa dan profesional muda.
            </motion.p>

            {/* Location pill */}
            <motion.div variants={fadeInUp} custom={3} className="flex items-start gap-2 text-slate-400 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" />
              <span>Jl. Mayjen HM Ryacudu Lrg. Sadar No.1352, 9/10 Ulu, Seberang Ulu I, Palembang 30252</span>
            </motion.div>

            {/* Highlights */}
            <motion.ul variants={fadeInUp} custom={4} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-slate-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  {h}
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div variants={fadeInUp} custom={5} className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-primary"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1da855] text-white font-semibold text-base px-7 py-4 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Tanya & Sewa via WhatsApp
              </a>
              <a
                href="tel:+6285377897696"
                id="hero-cta-call"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 border border-white/20 backdrop-blur-sm text-white font-medium text-base px-6 py-4 rounded-xl hover:bg-white/15 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                Telepon Leni
              </a>
            </motion.div>
          </motion.div>

          {/* Stat cards (right side) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col gap-4 items-end"
          >
            {[
              { value: "10+", label: "Fasilitas Lengkap", sub: "Termasuk AC & Kamar Mandi Dalam" },
              { value: "24/7", label: "Keamanan", sub: "CCTV & Akses Kunci Pribadi" },
              { value: "< 1 km", label: "Dari Pasar & Fasilitas", sub: "Lokasi Strategis di Palembang" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-6 py-5 w-64 text-white"
              >
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="font-semibold text-sm mt-0.5">{stat.label}</p>
                <p className="text-slate-400 text-xs mt-1">{stat.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            className="w-0.5 h-8 bg-white/20 rounded-full overflow-hidden"
            animate={{}}
          >
            <motion.div
              className="w-full h-1/2 bg-white/60 rounded-full"
              animate={{ y: ["0%", "200%"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ── AMENITIES SECTION ────────────────────────────────────────── */}
      <section
        id="fasilitas"
        aria-label="Fasilitas Kamar Kost Ginta"
        className="py-24 lg:py-32 bg-slate-50 border-y border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-6">
          {/* Section header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid lg:grid-cols-2 gap-8 mb-16 items-end"
          >
            <div>
              <motion.p variants={fadeInUp} className="text-xs font-semibold tracking-widest uppercase text-emerald-600 mb-3">
                Fasilitas Lengkap
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
                Semua yang Anda Butuhkan,{" "}
                <span className="text-slate-400">Sudah Tersedia</span>
              </motion.h2>
            </div>
            <motion.p variants={fadeInUp} className="text-slate-500 leading-relaxed text-lg">
              Setiap kamar di Kost Ginta dirancang untuk memberikan kenyamanan
              maksimal. Tidak ada biaya tersembunyi — semua fasilitas sudah
              termasuk dalam harga sewa bulanan.
            </motion.p>
          </motion.div>

          {/* Amenities grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {amenities.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                variants={fadeInUp}
                custom={i}
                className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-slate-300 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 group-hover:bg-emerald-50 flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-slate-600 group-hover:text-emerald-600 transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-slate-900 text-sm mb-1">{label}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 bg-slate-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div>
              <p className="text-white font-semibold text-lg">Siap Pindah?</p>
              <p className="text-slate-400 text-sm mt-1">
                Tanyakan harga dan ketersediaan kamar langsung ke Leni via WhatsApp.
              </p>
            </div>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              id="amenities-cta"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[#1da855] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Tanya Harga Sekarang
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── LOCATION SECTION ─────────────────────────────────────────── */}
      <section
        id="lokasi"
        aria-label="Lokasi dan Lingkungan Sekitar Kost Ginta"
        className="py-24 lg:py-32 bg-white"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid lg:grid-cols-2 gap-16 items-start"
          >
            {/* Left: Address & info */}
            <div className="space-y-8">
              <div>
                <motion.p variants={fadeInUp} className="text-xs font-semibold tracking-widest uppercase text-emerald-600 mb-3">
                  Lokasi Strategis
                </motion.p>
                <motion.h2 variants={fadeInUp} className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
                  Di Jantung{" "}
                  <span className="text-slate-400">Seberang Ulu I</span>
                </motion.h2>
              </div>

              {/* Address card */}
              <motion.div
                variants={fadeInUp}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Alamat Lengkap</p>
                    <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                      Jl. Mayjen HM Ryacudu Lrg. Sadar No.1352,{" "}
                      <br className="hidden sm:block" />
                      RT.30/RW.005, 9/10 Ulu,
                      <br className="hidden sm:block" />
                      Kecamatan Seberang Ulu I,
                      <br className="hidden sm:block" />
                      Kota Palembang, Sumatera Selatan 30252
                    </p>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-4 flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Hubungi Leni</p>
                    <a
                      href="tel:+6285377897696"
                      className="text-emerald-600 text-sm mt-0.5 hover:underline block"
                    >
                      +62 853-7789-7696
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Google Maps CTA */}
              <motion.a
                variants={fadeInUp}
                href="https://maps.google.com/?q=Jl.+Mayjen+HM+Ryacudu+Lrg.+Sadar+No.1352,+9/10+Ulu,+Seberang+Ulu+I,+Palembang"
                target="_blank"
                rel="noopener noreferrer"
                id="maps-cta"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-xl px-5 py-3 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                <MapPin className="w-4 h-4 text-red-500" />
                Buka di Google Maps
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>

            {/* Right: Landmarks */}
            <div className="space-y-6">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-3"
              >
                <motion.h3 variants={fadeInUp} className="text-lg font-semibold text-slate-900">
                  Tempat Penting di Sekitar Kost
                </motion.h3>
                <motion.p variants={fadeInUp} className="text-slate-500 text-sm">
                  Kost Ginta berada di lokasi yang sangat strategis — dekat
                  kampus, fasilitas kesehatan, transportasi umum, dan pusat
                  perbelanjaan.
                </motion.p>

                <div className="space-y-2 pt-2">
                  {landmarks.map(({ place, distance, category }, i) => (
                    <motion.div
                      key={place}
                      variants={fadeInUp}
                      custom={i}
                      className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0 group"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 transition-colors">
                          {place}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{category}</p>
                      </div>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full shrink-0 ml-4">
                        {distance}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Map embed placeholder */}
              <motion.div
                variants={fadeInUp}
                className="relative rounded-2xl overflow-hidden border border-slate-200 h-56 bg-slate-100"
              >
                <iframe
                  title="Peta Lokasi Kost Ginta Palembang"
                  src="https://maps.google.com/maps?q=Jl.+Mayjen+HM+Ryacudu,+Seberang+Ulu+I,+Palembang&output=embed&z=15"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA SECTION ────────────────────────────────────────── */}
      <section
        id="cta-final"
        aria-label="Hubungi Kost Ginta"
        className="py-24 bg-slate-950"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="space-y-6"
          >
            <motion.p variants={fadeInUp} className="text-xs font-semibold tracking-widest uppercase text-emerald-400">
              Jangan Tunda Lagi
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
              Temukan Kamar Impian Anda di Kost Ginta
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-slate-400 text-lg leading-relaxed">
              Kamar terbatas. Hubungi Leni sekarang via WhatsApp untuk
              mendapatkan informasi harga, melihat foto kamar, dan memesan
              sebelum kehabisan.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="final-cta-primary"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da855] text-white font-semibold text-lg px-8 py-5 rounded-xl shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Chat via WhatsApp Sekarang
              </a>
              <a
                href="tel:+6285377897696"
                id="final-cta-call"
                className="inline-flex items-center justify-center gap-3 bg-white/8 border border-white/15 text-white font-medium text-lg px-8 py-5 rounded-xl hover:bg-white/12 transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                +62 853-7789-7696
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Kost Ginta. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Seberang Ulu I, Palembang, Sumatera Selatan 30252</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
