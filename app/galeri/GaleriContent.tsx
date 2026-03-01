"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, ImageIcon } from "lucide-react";
import { galeriData } from "@/lib/data";

const categories = ["Semua", ...Array.from(new Set(galeriData.foto.map((f) => f.kategori)))];

export function GaleriContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeTab, setActiveTab] = useState<"foto" | "video">("foto");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filteredFoto = galeriData.foto.filter(
    (f) => activeCategory === "Semua" || f.kategori === activeCategory
  );

  return (
    <section className="py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex items-center gap-4 mb-8">
          {[
            { key: "foto", label: "📷 Foto", count: galeriData.foto.length },
            { key: "video", label: "🎬 Video", count: galeriData.video.length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as "foto" | "video")}
              className={`px-5 py-2.5 rounded-xl text-sm font-body font-semibold flex items-center gap-2 transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-surface-2 border border-surface text-base-secondary"
              }`}
            >
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.key ? "bg-white/20" : "bg-surface"}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {activeTab === "foto" && (
          <>
            {/* Category filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-body font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
                      : "bg-surface-2 border border-surface text-base-secondary hover:border-emerald-400/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Masonry-like Grid */}
            <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
              <AnimatePresence>
                {filteredFoto.map((foto, i) => (
                  <motion.div
                    key={foto.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    className="break-inside-avoid mb-4"
                  >
                    <div
                      className="relative group rounded-2xl overflow-hidden cursor-pointer border border-surface"
                      onClick={() => setLightbox(foto.src)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={foto.src}
                        alt={foto.judul}
                        className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        style={{ aspectRatio: i % 3 === 0 ? "1" : i % 3 === 1 ? "4/3" : "3/4" }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                        <div className="p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 w-full">
                          <div className="text-white font-display text-sm font-bold">{foto.judul}</div>
                          <div className="text-white/70 font-body text-xs mt-0.5">{foto.kategori}</div>
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ImageIcon className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}

        {activeTab === "video" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galeriData.video.map((vid, i) => (
              <motion.div
                key={vid.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-2 border border-surface rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${vid.youtube}`}
                    title={vid.judul}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display font-bold text-base-primary">{vid.judul}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lightbox} alt="Preview" className="w-full rounded-2xl shadow-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
