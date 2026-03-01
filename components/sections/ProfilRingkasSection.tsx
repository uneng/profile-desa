"use client";

import { motion } from "framer-motion";
import { Users, Home, Map, Calendar, Layers } from "lucide-react";
import { desaData } from "@/lib/data";
import { SectionHeader } from "@/components/ui";

const stats = [
  { icon: Users, value: desaData.penduduk, label: "Total Penduduk", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/30" },
  { icon: Home, value: `${desaData.kk} KK`, label: "Kepala Keluarga", color: "text-earth-600 dark:text-earth-400", bg: "bg-earth-50 dark:bg-earth-900/30" },
  { icon: Map, value: desaData.luas, label: "Luas Wilayah", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/30" },
  { icon: Layers, value: `${desaData.rw} RW`, label: "Rukun Warga", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-900/30" },
  { icon: Layers, value: `${desaData.rt} RT`, label: "Rukun Tetangga", color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-900/30" },
  { icon: Calendar, value: desaData.tahunBerdiri, label: "Tahun Berdiri", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-900/30" },
];

export function ProfilRingkasSection() {
  return (
    <section className="py-20 bg-emerald-950 dark:bg-gray-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,#10b981,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,#d4872a,transparent_40%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-500/20 text-emerald-400 mb-3 tracking-wider uppercase">
            Profil Singkat
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {desaData.nama} dalam Angka
          </h2>
          <p className="font-body text-emerald-200/60 max-w-xl mx-auto">
            Data statistik terkini {desaData.nama}, {desaData.kecamatan}, {desaData.kabupaten}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-colors duration-200"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="font-display text-2xl font-bold text-white leading-tight">{stat.value}</div>
              <div className="font-body text-xs text-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Info bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { label: "Kecamatan", value: desaData.kecamatan },
            { label: "Kabupaten", value: desaData.kabupaten },
            { label: "Provinsi", value: desaData.provinsi },
          ].map((item) => (
            <div key={item.label} className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 flex items-center justify-between">
              <span className="font-body text-sm text-white/50">{item.label}</span>
              <span className="font-body text-sm font-semibold text-emerald-400">{item.value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
