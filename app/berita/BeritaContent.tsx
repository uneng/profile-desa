"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, User, Tag, Search, ArrowRight } from "lucide-react";
import { beritaData } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Pemerintahan: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400",
  Kesehatan: "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400",
  Pembangunan: "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400",
  Pemberdayaan: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400",
  Prestasi: "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400",
  Sosial: "bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-400",
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

const categories = ["Semua", ...Array.from(new Set(beritaData.map((b) => b.kategori)))];

export function BeritaContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = beritaData.filter((b) => {
    const matchCat = activeCategory === "Semua" || b.kategori === activeCategory;
    const matchSearch = b.judul.toLowerCase().includes(search.toLowerCase()) || b.ringkasan.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section className="py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-base-secondary absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari berita..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-surface-2 border border-surface font-body text-sm text-base-primary placeholder:text-base-secondary focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>
          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-body font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-emerald-600 text-white shadow-md"
                    : "bg-surface-2 border border-surface text-base-secondary hover:border-emerald-500/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((berita, i) => (
            <motion.div
              key={berita.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href={`/berita/${berita.id}`} className="block group">
                <div className="bg-surface-2 border border-surface rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={berita.gambar}
                      alt={berita.judul}
                      className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold font-body mb-3 ${categoryColors[berita.kategori] || "bg-gray-100 text-gray-700"}`}>
                      {berita.kategori}
                    </span>
                    <h3 className="font-display text-lg font-bold text-base-primary mb-2 leading-tight line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {berita.judul}
                    </h3>
                    <p className="font-body text-sm text-base-secondary leading-relaxed line-clamp-3 mb-4">
                      {berita.ringkasan}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-surface">
                      <div className="flex items-center gap-3 text-xs text-base-secondary font-body">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDate(berita.tanggal)}</span>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-semibold font-body text-emerald-600 dark:text-emerald-400 group-hover:gap-2 transition-all">
                        Baca <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-display text-xl font-bold text-base-primary mb-2">Tidak ada hasil</h3>
            <p className="font-body text-sm text-base-secondary">Coba ubah filter atau kata kunci pencarian</p>
          </div>
        )}
      </div>
    </section>
  );
}
