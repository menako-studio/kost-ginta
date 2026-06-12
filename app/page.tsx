"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  Wind,
  Wifi,
  Tv,
  Zap,
  Droplets,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Bed,
  Archive,
  Utensils,
  Trees,
  Building2,
  ExternalLink,
} from "lucide-react";

// Custom Instagram Icon component to prevent build issues
function Instagram({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// ─── Constants ─────────────────────────────────────────────────────────────
const WA_NUMBER = "6285377897696";
const WA_MESSAGE = encodeURIComponent(
  "Halo, saya tertarik dengan informasi sewa kamar di Kost Ginta."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;
const IG_LINK = "https://www.instagram.com/kost.ginta/?hl=am-et";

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
  { icon: Droplets, label: "Air PAM", desc: "Sumber air bersih lancar & stabil" },
  { icon: Zap, label: "Listrik Termasuk", desc: "Sewa sudah termasuk biaya pemakaian listrik" },
  { icon: Wifi, label: "WiFi Kencang", desc: "Koneksi internet unlimited untuk belajar & medsos" },
  { icon: Bed, label: "Tempat Tidur", desc: "Sudah dilengkapi kasur yang nyaman" },
  { icon: Archive, label: "Lemari Pakaian", desc: "Lemari penyimpanan di setiap kamar" },
  { icon: Wind, label: "Kipas Angin", desc: "Aliran udara sejuk (tanpa AC)" },
  { icon: Tv, label: "TV Bersama", desc: "Televisi bersama di ruang tamu untuk hiburan" },
  { icon: Utensils, label: "Kompor / Dapur Umum", desc: "Fasilitas dapur bersama untuk memasak" },
  { icon: Trees, label: "Taman Belajar & Santai", desc: "Area taman luar ruangan yang asri" },
  { icon: Building2, label: "Rooftop Nongkrong", desc: "Area atap terbuka untuk bersosialisasi & santai" },
];

const landmarks = [
  { 
    place: "Universitas Bina Darma", 
    distance: "Sangat Dekat (±1 menit / Selangkah)", 
    category: "Kampus Utama",
    link: "https://maps.app.goo.gl/r8TkqNxVNSWPBBLd8"
  },
  { 
    place: "Universitas Kader Bangsa (UKB)", 
    distance: "Sangat Dekat (±2 menit / Selangkah)", 
    category: "Kampus Utama",
    link: "https://maps.app.goo.gl/HaiFG8KhLiHr411B6"
  },
  { place: "RSUD Palembang Bari", distance: "±1.2 km", category: "Rumah Sakit" },
  { place: "Pasar 9/10 Ulu", distance: "±0.4 km", category: "Pusat Perbelanjaan" },
  { place: "Jembatan Ampera", distance: "±2.5 km", category: "Landmark Kota" },
  { place: "Halte BRT Transmusi", distance: "±0.3 km", category: "Transportasi Umum" },
];

const highlights = [
  "Dekat Universitas Bina Darma & UKB",
  "Rooftop & Taman santai untuk belajar",
  "Sudah termasuk Listrik, Air PAM & Wifi",
  "Kamar fully furnished (Kasur & Lemari)",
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
          <div className="flex items-center gap-3">
            <a
              href={IG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 text-slate-600 hover:text-pink-600 hover:border-pink-200 transition-all duration-200"
              title="Instagram Kost Ginta"
            >
              <Instagram className="w-4 h-4" />
            </a>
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
              Kost mahasiswa & umum di Seberang Ulu I. Sangat strategis dekat Universitas Bina Darma & UKB. Fasilitas lengkap: WiFi kencang, listrik, air PAM, taman belajar, dan rooftop.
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
              { value: "2 Pilihan", label: "Varian Kamar", sub: "Pilihan Kamar Mandi Dalam & Luar" },
              { value: "< 5 Menit", label: "Ke Kampus UBD & UKB", sub: "Akses jalan kaki sangat dekat" },
              { value: "Rooftop & Taman", label: "Area Bersama", sub: "Tempat santai & belajar terbuka" },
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
              Nikmati fasilitas bersama yang lengkap untuk menunjang aktivitas belajar dan bersosialisasi Anda. Semua fasilitas utama sudah termasuk dalam sewa.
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
                Tanyakan ketersediaan kamar langsung ke Leni via WhatsApp.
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
              Hubungi Kami Sekarang
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── ROOM VARIANTS SECTION ───────────────────────────────────── */}
      <section
        id="harga-kamar"
        aria-label="Varian Kamar dan Harga Kost Ginta"
        className="py-24 lg:py-32 bg-white border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-emerald-600 mb-3">
              Pilihan Varian Kamar
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight tracking-tight">
              Sewa Bulanan & Tahunan Yang Ekonomis
            </h2>
            <p className="text-slate-500 leading-relaxed text-lg mt-4">
              Kost Ginta menawarkan pilihan kamar sesuai kebutuhan Anda. Nikmati seluruh fasilitas bersama seperti dapur umum, taman belajar, wifi, dan rooftop.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Card 1: Kamar Mandi Luar */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col justify-between hover:border-slate-300 hover:shadow-lg transition-all duration-300">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-slate-600 bg-slate-200/60 px-3 py-1 rounded-full mb-6">
                  Hemat & Nyaman
                </span>
                <h3 className="text-2xl font-bold text-slate-900">Kamar Mandi Luar</h3>
                <p className="text-slate-500 text-sm mt-2">
                  Pilihan ekonomis dengan akses penuh ke seluruh fasilitas kost.
                </p>
                <div className="my-6 border-y border-slate-200 py-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">Rp 900.000</span>
                    <span className="text-slate-500 text-sm">/ bulan</span>
                  </div>
                  <div className="text-slate-500 text-xs mt-1">
                    Atau <span className="font-semibold text-slate-700">Rp 9.000.000</span> / tahun (Hemat Rp 1,8 Juta!)
                  </div>
                </div>
                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-2.5 text-slate-600 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Kamar mandi luar (bersih & terawat)</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-slate-600 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Kipas angin (tanpa AC)</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-slate-600 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Sudah termasuk kasur & lemari pakaian</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-slate-600 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Free WiFi, Air PAM, & Listrik</span>
                  </li>
                </ul>
              </div>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm"
              >
                Pilih Kamar Ini
              </a>
            </div>

            {/* Card 2: Kamar Mandi Dalam */}
            <div className="bg-emerald-950 border border-emerald-800 text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-8 -mt-8" />
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-emerald-300 bg-emerald-900/60 px-3 py-1 rounded-full mb-6 border border-emerald-800">
                  Lebih Privasi
                </span>
                <h3 className="text-2xl font-bold">Kamar Mandi Dalam</h3>
                <p className="text-emerald-300/80 text-sm mt-2">
                  Kamar dengan kenyamanan ekstra dan kamar mandi pribadi.
                </p>
                <div className="my-6 border-y border-emerald-800 py-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">Hubungi Kontak</span>
                  </div>
                  <div className="text-emerald-300/60 text-xs mt-1">
                    Harga sedikit lebih mahal (Hubungi Pemilik)
                  </div>
                </div>
                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-2.5 text-emerald-100/90 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Kamar mandi dalam pribadi</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-emerald-100/90 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Kipas angin (tanpa AC)</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-emerald-100/90 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Sudah termasuk kasur & lemari pakaian</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-emerald-100/90 text-sm">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Free WiFi, Air PAM, & Listrik</span>
                  </li>
                </ul>
              </div>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold py-3.5 rounded-xl transition-colors text-sm shadow-md"
              >
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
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
                  {landmarks.map(({ place, distance, category, link }, i) => {
                    const Content = (
                      <div className="flex items-center justify-between w-full py-3">
                        <div>
                          <p className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-1.5">
                            {place}
                            {link && <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">{category}</p>
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full shrink-0 ml-4">
                          {distance}
                        </span>
                      </div>
                    );

                    if (link) {
                      return (
                        <motion.a
                          key={place}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          variants={fadeInUp}
                          custom={i}
                          className="flex items-center border-b border-slate-100 last:border-0 group hover:bg-slate-50 px-3 rounded-xl transition-all duration-200 -mx-3"
                        >
                          {Content}
                        </motion.a>
                      );
                    }

                    return (
                      <motion.div
                        key={place}
                        variants={fadeInUp}
                        custom={i}
                        className="flex items-center border-b border-slate-100 last:border-0 group px-3 -mx-3"
                      >
                        {Content}
                      </motion.div>
                    );
                  })}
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
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Kost Ginta. All rights reserved.</p>
            <a
              href={IG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-pink-600 transition-colors duration-200 font-medium"
            >
              <Instagram className="w-4 h-4" />
              @kost.ginta
            </a>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Seberang Ulu I, Palembang, Sumatera Selatan 30252</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
