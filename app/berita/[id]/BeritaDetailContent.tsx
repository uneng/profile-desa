"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Tag } from "lucide-react";
import { beritaData } from "@/lib/data";

type Berita = (typeof beritaData)[number];

const categoryColors: Record<string, string> = {
  Pemerintahan: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400",
  Kesehatan: "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400",
  Pembangunan: "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400",
  Pemberdayaan: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400",
  Prestasi: "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400",
  Sosial: "bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-400",
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function BeritaDetailContent({ berita }: { berita: Berita }) {
  const related = beritaData.filter((b) => b.id !== berita.id && b.kategori === berita.kategori).slice(0, 3);

  return (
    <div className="bg-surface min-h-screen">
      {/* Header image */}
      <div className="relative pt-16 h-72 md:h-96 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={berita.gambar} alt={berita.judul} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/berita" className="inline-flex items-center gap-2 text-sm font-body text-base-secondary hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Berita
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold font-body mb-4 ${categoryColors[berita.kategori] || "bg-gray-100 text-gray-700"}`}>
            {berita.kategori}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-base-primary mb-6 leading-tight">
            {berita.judul}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-base-secondary font-body mb-8 pb-8 border-b border-surface">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-emerald-500" /> {formatDate(berita.tanggal)}</span>
            <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-emerald-500" /> {berita.penulis}</span>
          </div>

          <div className="prose max-w-none font-body text-base-secondary leading-relaxed space-y-4">
            <p className="text-lg text-base-primary font-medium">{berita.ringkasan}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
              et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur.
            </p>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
              laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
              totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
              explicabo.
            </p>
            <p>
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni
              dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor
              sit amet, consectetur, adipisci velit.
            </p>
          </div>
        </motion.div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 pt-10 border-t border-surface">
            <h3 className="font-display text-xl font-bold text-base-primary mb-6">Berita Terkait</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link key={r.id} href={`/berita/${r.id}`} className="block group">
                  <div className="bg-surface-2 border border-surface rounded-xl overflow-hidden hover:shadow-md transition-all duration-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.gambar} alt={r.judul} className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="p-4">
                      <h4 className="font-display text-sm font-bold text-base-primary line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {r.judul}
                      </h4>
                      <p className="font-body text-xs text-base-secondary mt-1">{formatDate(r.tanggal)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
