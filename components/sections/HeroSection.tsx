"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { desaData } from "@/lib/data";

const slides = [
  {
    id: 1,
    bg: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80",
    title: "Selamat Datang di",
    highlight: desaData.nama,
    subtitle: `${desaData.kecamatan}, ${desaData.kabupaten}, ${desaData.provinsi}`,
    cta: "Jelajahi Profil",
    ctaHref: "/profil",
  },
  {
    id: 2,
    bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80",
    title: "Potensi Alam yang",
    highlight: "Melimpah",
    subtitle: "Lahan pertanian produktif, wisata alam, dan UMKM unggulan yang terus berkembang.",
    cta: "Lihat Potensi",
    ctaHref: "/profil",
  },
  {
    id: 3,
    bg: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=80",
    title: "Bersama Membangun",
    highlight: "Desa Maju",
    subtitle: "Pemerintah dan masyarakat bersinergi mewujudkan desa yang mandiri, sejahtera, dan berbudaya.",
    cta: "Berita Terkini",
    ctaHref: "/berita",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <div className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={{
            enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.bg}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/85 via-emerald-950/60 to-emerald-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/50 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-2xl"
            >
              {/* Location badge */}
              <div className="flex items-center gap-2 mb-6">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-body">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  {desaData.kecamatan}, {desaData.kabupaten}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
                {slide.title}{" "}
                <span className="text-emerald-400">{slide.highlight}</span>
              </h1>
              <p className="font-body text-white/75 text-lg mb-8 leading-relaxed">
                {slide.subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-body font-semibold text-sm transition-all duration-200 shadow-lg hover:shadow-emerald-500/30 hover:scale-105"
                >
                  {slide.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/kontak"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-body font-semibold text-sm transition-all duration-200"
                >
                  Hubungi Kami
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute z-10 bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-6 h-2 bg-emerald-400" : "w-2 h-2 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Stats bar */}
      <div className="absolute z-10 bottom-0 left-0 right-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hidden md:grid grid-cols-4 divide-x divide-white/10 bg-black/40 backdrop-blur-md rounded-t-2xl overflow-hidden border border-white/10 border-b-0"
          >
            {[
              { value: desaData.penduduk, label: "Total Penduduk" },
              { value: `${desaData.kk} KK`, label: "Kepala Keluarga" },
              { value: desaData.luas, label: "Luas Wilayah" },
              { value: `${desaData.rw} RW / ${desaData.rt} RT`, label: "Pembagian Wilayah" },
            ].map((stat) => (
              <div key={stat.label} className="px-6 py-4 text-center">
                <div className="font-display text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/60 font-body mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
