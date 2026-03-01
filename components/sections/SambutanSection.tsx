"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { desaData, perangkatDesa } from "@/lib/data";

export function SambutanSection() {
  const kades = perangkatDesa[0];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-emerald-200 dark:border-emerald-800" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt={kades.nama}
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="font-display text-xl font-bold text-white">{kades.nama}</div>
                  <div className="font-body text-sm text-emerald-300">{kades.jabatan}</div>
                  <div className="font-body text-xs text-white/60 mt-1">Periode {kades.periode}</div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -right-6 top-1/3 bg-emerald-500 text-white rounded-2xl p-4 shadow-xl"
            >
              <div className="font-display text-2xl font-bold">79</div>
              <div className="font-body text-xs text-emerald-100">Tahun Berdiri</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-4 tracking-wider uppercase">
              Sambutan
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-base-primary mb-6 leading-tight">
              Selamat Datang di{" "}
              <span className="text-emerald-600 dark:text-emerald-400">{desaData.nama}</span>
            </h2>

            <div className="relative mb-6">
              <Quote className="w-8 h-8 text-emerald-200 dark:text-emerald-800 absolute -top-2 -left-2" />
              <blockquote className="pl-6 border-l-4 border-emerald-500 font-body text-base-secondary leading-relaxed italic">
                Dengan penuh rasa syukur dan kebanggaan, saya menyambut kedatangan Anda di website resmi {desaData.nama}.
                Desa kita adalah permata yang kaya akan potensi alam, budaya, dan sumber daya manusia yang luar biasa.
              </blockquote>
            </div>

            <div className="space-y-4 font-body text-base-secondary leading-relaxed">
              <p>
                Melalui website ini, kami berharap dapat memberikan informasi yang transparan dan akuntabel
                mengenai penyelenggaraan pemerintahan, pembangunan, dan pemberdayaan masyarakat desa.
              </p>
              <p>
                Mari bersama-sama kita wujudkan {desaData.nama} yang lebih maju, sejahtera, dan mandiri.
                Partisipasi aktif seluruh warga adalah kunci keberhasilan pembangunan desa kita.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-surface">
              <div className="font-display font-semibold text-base-primary">{kades.nama}</div>
              <div className="font-body text-sm text-emerald-600 dark:text-emerald-400">{kades.jabatan} {desaData.nama}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
