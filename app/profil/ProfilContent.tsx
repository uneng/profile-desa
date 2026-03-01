"use client";

import { motion } from "framer-motion";
import { MapPin, Users, Home, Map, Calendar, CheckCircle2, Target, Eye } from "lucide-react";
import { desaData, potensiDesa } from "@/lib/data";

export function ProfilContent() {
  return (
    <div className="bg-surface">
      {/* Sejarah */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-4 tracking-wider uppercase">
                Sejarah Desa
              </span>
              <h2 className="font-display text-3xl font-bold text-base-primary mb-6">
                Asal Usul Desa Simulasi
              </h2>
              <div className="space-y-4 font-body text-base-secondary leading-relaxed">
                <p>
                  Desa Simulasi berdiri pada tahun 1945, bertepatan dengan proklamasi kemerdekaan Republik Indonesia.
                  Nama "Simulasi" berasal dari bahasa Jawa yang berarti "suka/senang untuk maju", mencerminkan
                  semangat masyarakat yang selalu berusaha untuk berkembang.
                </p>
                <p>
                  Desa ini didirikan oleh para tokoh masyarakat yang dipimpin oleh Mbah Sastro, seorang pemimpin
                  kharismatik yang berhasil menyatukan beberapa dusun yang sebelumnya berdiri sendiri-sendiri.
                  Wilayah desa awalnya hanya meliputi 3 dusun, namun seiring perkembangan waktu berkembang menjadi 6 dusun.
                </p>
                <p>
                  Selama perjalanannya, Desa Simulasi telah mengalami berbagai perkembangan signifikan, mulai dari
                  bidang pertanian, infrastruktur, pendidikan, hingga pemberdayaan ekonomi masyarakat yang terus
                  meningkat dari tahun ke tahun.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="relative rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1567360425618-1594206637d2?w=700&q=80" alt="Sejarah Desa" className="w-full aspect-[4/3] object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-16 bg-emerald-50/50 dark:bg-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Visi & Misi
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Visi dan Misi Desa</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visi */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-emerald-600 dark:bg-emerald-800 rounded-2xl p-8 text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold">Visi</h3>
              </div>
              <blockquote className="font-display text-lg italic leading-relaxed text-white/90">
                "Terwujudnya Desa Sukamaju yang Maju, Mandiri, Sejahtera, dan Berbudaya Berlandaskan Gotong Royong"
              </blockquote>
            </motion.div>

            {/* Misi */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-surface-2 border border-surface rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-display text-xl font-bold text-base-primary">Misi</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Meningkatkan kualitas tata kelola pemerintahan desa yang transparan dan akuntabel",
                  "Mengembangkan potensi ekonomi lokal dan meningkatkan kesejahteraan masyarakat",
                  "Meningkatkan kualitas SDM melalui pendidikan dan pelatihan",
                  "Membangun infrastruktur yang berkelanjutan dan berwawasan lingkungan",
                  "Melestarikan nilai-nilai budaya dan kearifan lokal masyarakat",
                ].map((misi, i) => (
                  <li key={i} className="flex gap-3 font-body text-sm text-base-secondary">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{misi}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Data Umum */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Data Umum
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Data Umum Desa</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              ["Nama Desa", desaData.nama],
              ["Kecamatan", desaData.kecamatan],
              ["Kabupaten", desaData.kabupaten],
              ["Provinsi", desaData.provinsi],
              ["Kode Pos", desaData.kodePos],
              ["Luas Wilayah", desaData.luas],
              ["Jumlah Penduduk", desaData.penduduk],
              ["Jumlah KK", desaData.kk + " KK"],
              ["Jumlah RT", desaData.rt + " RT"],
              ["Jumlah RW", desaData.rw + " RW"],
              ["Tahun Berdiri", desaData.tahunBerdiri],
              ["Kode Desa", "3325072007"],
            ].map(([label, value], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between bg-surface-2 border border-surface rounded-xl px-5 py-3"
              >
                <span className="font-body text-sm text-base-secondary">{label}</span>
                <span className="font-body text-sm font-semibold text-base-primary">{value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Peta Wilayah */}
      <section className="py-16 bg-emerald-50/50 dark:bg-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Peta Wilayah
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Peta Desa Sukamaju</h2>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-surface">
            <iframe
              src={`https://maps.google.com/maps?q=${desaData.koordinat.lat},${desaData.koordinat.lng}&z=14&output=embed`}
              width="100%"
              height="450"
              loading="lazy"
              className="w-full"
              title="Peta Desa Sukamaju"
            />
          </div>
        </div>
      </section>

      {/* Potensi */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Potensi Desa
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Potensi Unggulan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {potensiDesa.map((item, i) => (
              <motion.div
                key={item.judul}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-2 border border-surface rounded-2xl p-6"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display text-lg font-bold text-base-primary mb-2">{item.judul}</h3>
                <p className="font-body text-sm text-base-secondary leading-relaxed mb-4">{item.deskripsi}</p>
                <div className="pt-4 border-t border-surface">
                  <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">{item.angka}</div>
                  <div className="font-body text-xs text-base-secondary">{item.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
