"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";
import { beritaData } from "@/lib/data";
import { SectionHeader } from "@/components/ui";

const categoryColors: Record<string, string> = {
  Pemerintahan: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400",
  Kesehatan: "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400",
  Pembangunan: "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400",
  Pemberdayaan: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400",
  Prestasi: "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400",
  Sosial: "bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-400",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export function BeritaHighlightSection() {
  const latestBerita = beritaData.slice(0, 4);
  const featured = latestBerita[0];
  const others = latestBerita.slice(1);

  return (
    <section className="py-20 bg-emerald-50/50 dark:bg-emerald-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Informasi Terbaru
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-base-primary">
              Berita & Pengumuman
            </h2>
          </div>
          <Link
            href="/berita"
            className="hidden md:flex items-center gap-2 text-sm font-body font-semibold text-emerald-600 dark:text-emerald-400 hover:gap-3 transition-all duration-200"
          >
            Semua Berita <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <Link href={`/berita/${featured.id}`} className="block group">
              <div className="relative rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.gambar}
                  alt={featured.judul}
                  className="w-full aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold font-body mb-3 ${categoryColors[featured.kategori] || "bg-gray-100 text-gray-700"}`}>
                    {featured.kategori}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-tight mb-3 group-hover:text-emerald-300 transition-colors">
                    {featured.judul}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-white/60 font-body">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDate(featured.tanggal)}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {featured.penulis}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Others */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {others.map((berita, i) => (
              <motion.div
                key={berita.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/berita/${berita.id}`} className="block group">
                  <div className="flex gap-4 bg-surface-2 border border-surface rounded-2xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={berita.gambar}
                      alt={berita.judul}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="flex-1 min-w-0">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold font-body mb-1.5 ${categoryColors[berita.kategori] || "bg-gray-100 text-gray-700"}`}>
                        {berita.kategori}
                      </span>
                      <h4 className="font-display text-sm font-bold text-base-primary leading-tight mb-1 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {berita.judul}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-base-secondary font-body">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(berita.tanggal)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link
            href="/berita"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-body font-semibold text-sm transition-all duration-200"
          >
            Semua Berita <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
