"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { potensiDesa } from "@/lib/data";
import { SectionHeader } from "@/components/ui";

export function PotensiSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Potensi Unggulan"
          title="Kekayaan & Potensi Desa"
          subtitle="Desa Simulasi memiliki beragam potensi unggulan yang terus dikembangkan untuk kesejahteraan masyarakat."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {potensiDesa.map((item, i) => (
            <motion.div
              key={item.judul}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-surface-2 border border-surface rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-display text-xl font-bold text-base-primary mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {item.judul}
              </h3>
              <p className="font-body text-sm text-base-secondary leading-relaxed mb-4">
                {item.deskripsi}
              </p>
              <div className="pt-4 border-t border-surface">
                <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {item.angka}
                </div>
                <div className="font-body text-xs text-base-secondary">{item.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/profil"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-body font-semibold text-sm transition-all duration-200"
          >
            Selengkapnya
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
