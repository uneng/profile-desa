"use client";

import { motion } from "framer-motion";
import { Award, Users, Building2 } from "lucide-react";
import { perangkatDesa } from "@/lib/data";

export function PemerintahanContent() {
  const kades = perangkatDesa[0];
  const perangkat = perangkatDesa.slice(1);

  const lembaga = [
    { nama: "BPD (Badan Permusyawaratan Desa)", ketua: "Wahyu Hidayat, S.Sos", anggota: 7 },
    { nama: "LPMD (Lembaga Pemberdayaan Masyarakat)", ketua: "Hj. Fatimah Zahra", anggota: 9 },
    { nama: "PKK (Pemberdayaan Kesejahteraan Keluarga)", ketua: "Ny. Sri Lestari Fauzi", anggota: 45 },
    { nama: "Karang Taruna", ketua: "Rizky Pratama", anggota: 38 },
    { nama: "RT/RW", ketua: "Koordinasi 6 RW / 18 RT", anggota: 24 },
    { nama: "BABINSA", ketua: "Sertu Ahmad Yasir", anggota: 2 },
  ];

  return (
    <div className="bg-surface">
      {/* Profil Kepala Desa */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Kepala Desa
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Profil Kepala Desa</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-surface-2 border border-surface rounded-2xl overflow-hidden"
            >
              <div className="bg-emerald-600 h-24" />
              <div className="px-8 pb-8 -mt-12">
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-surface-2 shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" alt={kades.nama} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 mb-2">
                    <h3 className="font-display text-2xl font-bold text-base-primary">{kades.nama}</h3>
                    <p className="font-body text-emerald-600 dark:text-emerald-400 font-medium">{kades.jabatan}</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-sm font-body font-semibold">
                    <Award className="w-4 h-4" />
                    Periode {kades.periode}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: "Jabatan", value: kades.jabatan },
                    { label: "Periode", value: kades.periode },
                    { label: "Pendidikan", value: kades.pendidikan },
                    { label: "Status", value: "Aktif" },
                  ].map((item) => (
                    <div key={item.label} className="bg-surface rounded-xl p-3 text-center">
                      <div className="font-body text-xs text-base-secondary mb-1">{item.label}</div>
                      <div className="font-body text-sm font-semibold text-base-primary">{item.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 font-body text-sm text-base-secondary leading-relaxed">
                  <p>
                    {kades.nama} terpilih sebagai Kepala Desa Simulasi pada pemilihan kepala desa tahun 2021
                    dengan perolehan suara 68%. Beliau merupakan putra asli Desa Simulasi yang berkomitmen
                    untuk membawa kemajuan dan kesejahteraan bagi seluruh warga masyarakat.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="py-16 bg-emerald-50/50 dark:bg-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Struktur Organisasi
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Bagan Organisasi Pemerintah Desa</h2>
          </div>

          {/* Org Chart */}
          <div className="overflow-x-auto">
            <div className="min-w-max mx-auto">
              {/* Kepala Desa */}
              <div className="flex justify-center mb-6">
                <div className="bg-emerald-600 text-white rounded-2xl px-8 py-4 text-center shadow-lg">
                  <div className="font-display font-bold">{kades.nama}</div>
                  <div className="font-body text-sm text-emerald-200 mt-0.5">Kepala Desa</div>
                </div>
              </div>

              {/* Line */}
              <div className="flex justify-center mb-0">
                <div className="w-0.5 h-8 bg-emerald-300 dark:bg-emerald-700" />
              </div>

              {/* Sekdes */}
              <div className="flex justify-center mb-6">
                <div className="bg-emerald-700 dark:bg-emerald-800 text-white rounded-2xl px-6 py-3 text-center shadow-md">
                  <div className="font-body font-semibold text-sm">Budi Santoso</div>
                  <div className="font-body text-xs text-emerald-200 mt-0.5">Sekretaris Desa</div>
                </div>
              </div>

              {/* Line branches */}
              <div className="flex justify-center mb-0">
                <div className="w-0.5 h-6 bg-emerald-300 dark:bg-emerald-700" />
              </div>

              <div className="grid grid-cols-3 gap-4 relative">
                {/* Kaur */}
                <div className="space-y-3">
                  <div className="text-center font-body text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Kaur</div>
                  {[
                    { nama: "Siti Rahayu", jabatan: "Kaur Keuangan" },
                    { nama: "Joko Purnomo", jabatan: "Kaur Perencanaan" },
                    { nama: "Rina Wulandari", jabatan: "Kaur TU & Umum" },
                  ].map((p) => (
                    <div key={p.jabatan} className="bg-surface-2 border border-surface rounded-xl p-3 text-center">
                      <div className="font-body text-sm font-semibold text-base-primary">{p.nama}</div>
                      <div className="font-body text-xs text-base-secondary mt-0.5">{p.jabatan}</div>
                    </div>
                  ))}
                </div>

                {/* Kasi */}
                <div className="space-y-3">
                  <div className="text-center font-body text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Kasi</div>
                  {[
                    { nama: "Suparjo", jabatan: "Kasi Pemerintahan" },
                    { nama: "Dewi Lestari", jabatan: "Kasi Kesejahteraan" },
                    { nama: "Agus Hermawan", jabatan: "Kasi Pelayanan" },
                  ].map((p) => (
                    <div key={p.jabatan} className="bg-surface-2 border border-surface rounded-xl p-3 text-center">
                      <div className="font-body text-sm font-semibold text-base-primary">{p.nama}</div>
                      <div className="font-body text-xs text-base-secondary mt-0.5">{p.jabatan}</div>
                    </div>
                  ))}
                </div>

                {/* Kadus */}
                <div className="space-y-3">
                  <div className="text-center font-body text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Kadus</div>
                  {[
                    { nama: "Hartono", jabatan: "Kadus Krajan" },
                    { nama: "Marsono", jabatan: "Kadus Lor" },
                    { nama: "Sukardi", jabatan: "Kadus Kidul" },
                  ].map((p) => (
                    <div key={p.jabatan} className="bg-surface-2 border border-surface rounded-xl p-3 text-center">
                      <div className="font-body text-sm font-semibold text-base-primary">{p.nama}</div>
                      <div className="font-body text-xs text-base-secondary mt-0.5">{p.jabatan}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perangkat Desa */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Perangkat Desa
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Seluruh Perangkat Desa</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {perangkatDesa.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-surface-2 border border-surface rounded-2xl overflow-hidden text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://picsum.photos/seed/person${p.id}/200/200`}
                  alt={p.nama}
                  className="w-full aspect-square object-cover"
                />
                <div className="p-4">
                  <div className="font-display font-bold text-sm text-base-primary">{p.nama}</div>
                  <div className="font-body text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">{p.jabatan}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lembaga Desa */}
      <section className="py-16 bg-emerald-50/50 dark:bg-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
              Lembaga Desa
            </span>
            <h2 className="font-display text-3xl font-bold text-base-primary">Lembaga Kemasyarakatan</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lembaga.map((l, i) => (
              <motion.div
                key={l.nama}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-surface-2 border border-surface rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-display font-bold text-base-primary mb-3">{l.nama}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-base-secondary">Ketua</span>
                    <span className="font-semibold text-base-primary text-right">{l.ketua}</span>
                  </div>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-base-secondary">Anggota</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{l.anggota} Orang</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
