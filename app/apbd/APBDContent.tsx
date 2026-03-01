"use client";

import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, RadialBarChart, RadialBar,
} from "recharts";
import { TrendingUp, DollarSign, PieChartIcon } from "lucide-react";
import { apbdData } from "@/lib/data";

function formatRupiah(val: number) {
  if (val >= 1_000_000_000) return `Rp ${(val / 1_000_000_000).toFixed(2)} M`;
  if (val >= 1_000_000) return `Rp ${(val / 1_000_000).toFixed(0)} Jt`;
  return `Rp ${val.toLocaleString("id-ID")}`;
}

function formatRupiahFull(val: number) {
  return `Rp ${val.toLocaleString("id-ID")}`;
}

export function APBDContent() {
  const { sumberDana, bidang, totalAnggaran, totalRealisasi, tahun } = apbdData;
  const persentaseRealisasi = Math.round((totalRealisasi / totalAnggaran) * 100);

  const pieData = sumberDana.map((s) => ({
    name: s.sumber,
    value: s.anggaran,
    color: s.warna,
  }));

  const barData = sumberDana.map((s) => ({
    name: s.sumber,
    Anggaran: s.anggaran,
    Realisasi: s.realisasi,
  }));

  const bidangData = bidang.map((b) => ({
    name: b.bidang.length > 20 ? b.bidang.slice(0, 20) + "..." : b.bidang,
    fullName: b.bidang,
    Anggaran: b.anggaran,
    Realisasi: b.realisasi,
    persen: Math.round((b.realisasi / b.anggaran) * 100),
  }));

  return (
    <div className="bg-surface">
      {/* Summary Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-emerald-600 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-body text-sm text-emerald-100">Total Anggaran {tahun}</span>
                <DollarSign className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="font-display text-3xl font-bold">{formatRupiah(totalAnggaran)}</div>
              <div className="font-body text-xs text-emerald-200 mt-1">{formatRupiahFull(totalAnggaran)}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-surface-2 border border-surface rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-body text-sm text-base-secondary">Total Realisasi</span>
                <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="font-display text-3xl font-bold text-base-primary">{formatRupiah(totalRealisasi)}</div>
              <div className="font-body text-xs text-base-secondary mt-1">{formatRupiahFull(totalRealisasi)}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-surface-2 border border-surface rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-body text-sm text-base-secondary">Persentase Serapan</span>
                <PieChartIcon className="w-5 h-5 text-earth-600 dark:text-earth-400" />
              </div>
              <div className="font-display text-3xl font-bold text-earth-600 dark:text-earth-400">{persentaseRealisasi}%</div>
              <div className="w-full bg-surface rounded-full h-2 mt-3">
                <div
                  className="bg-earth-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${persentaseRealisasi}%` }}
                />
              </div>
            </motion.div>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Pie Chart */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-surface-2 border border-surface rounded-2xl p-6"
            >
              <h3 className="font-display text-xl font-bold text-base-primary mb-6">Komposisi Anggaran per Sumber Dana</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => formatRupiah(v)} />
                  <Legend
                    formatter={(value) => <span className="font-body text-xs text-base-secondary">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Bar Chart Sumber Dana */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-surface-2 border border-surface rounded-2xl p-6"
            >
              <h3 className="font-display text-xl font-bold text-base-primary mb-6">Penyerapan Anggaran per Sumber Dana</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: "Plus Jakarta Sans" }} />
                  <YAxis tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}Jt`} tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(v: number) => formatRupiah(v)} />
                  <Legend formatter={(v) => <span className="font-body text-xs">{v}</span>} />
                  <Bar dataKey="Anggaran" fill="#059669" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Realisasi" fill="#d4872a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Bar Chart Bidang */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-2 border border-surface rounded-2xl p-6 mb-8"
          >
            <h3 className="font-display text-xl font-bold text-base-primary mb-6">Anggaran dan Realisasi per Bidang</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bidangData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis type="number" tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}Jt`} tick={{ fontSize: 10 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={130} />
                <Tooltip formatter={(v: number) => formatRupiah(v)} />
                <Legend formatter={(v) => <span className="font-body text-xs">{v}</span>} />
                <Bar dataKey="Anggaran" fill="#059669" radius={[0, 4, 4, 0]} />
                <Bar dataKey="Realisasi" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Detail Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-2 border border-surface rounded-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-surface">
              <h3 className="font-display text-xl font-bold text-base-primary">Rincian Anggaran per Bidang</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface">
                  <tr>
                    <th className="text-left px-6 py-3 font-body text-xs font-semibold text-base-secondary uppercase tracking-wider">Bidang</th>
                    <th className="text-right px-6 py-3 font-body text-xs font-semibold text-base-secondary uppercase tracking-wider">Anggaran</th>
                    <th className="text-right px-6 py-3 font-body text-xs font-semibold text-base-secondary uppercase tracking-wider">Realisasi</th>
                    <th className="text-right px-6 py-3 font-body text-xs font-semibold text-base-secondary uppercase tracking-wider">Serapan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface">
                  {bidang.map((b) => {
                    const pct = Math.round((b.realisasi / b.anggaran) * 100);
                    return (
                      <tr key={b.bidang} className="hover:bg-surface transition-colors">
                        <td className="px-6 py-4 font-body text-sm text-base-primary">{b.bidang}</td>
                        <td className="px-6 py-4 font-body text-sm text-base-secondary text-right">{formatRupiah(b.anggaran)}</td>
                        <td className="px-6 py-4 font-body text-sm text-emerald-600 dark:text-emerald-400 text-right font-semibold">{formatRupiah(b.realisasi)}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 bg-surface rounded-full h-1.5">
                              <div
                                className={`h-1.5 rounded-full ${pct >= 90 ? "bg-emerald-500" : pct >= 70 ? "bg-earth-500" : "bg-red-500"}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="font-body text-xs font-semibold text-base-secondary w-8">{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {/* Total */}
                  <tr className="bg-emerald-50 dark:bg-emerald-900/20">
                    <td className="px-6 py-4 font-body text-sm font-bold text-base-primary">TOTAL</td>
                    <td className="px-6 py-4 font-body text-sm font-bold text-base-primary text-right">{formatRupiah(totalAnggaran)}</td>
                    <td className="px-6 py-4 font-body text-sm font-bold text-emerald-600 dark:text-emerald-400 text-right">{formatRupiah(totalRealisasi)}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-body text-sm font-bold text-emerald-600 dark:text-emerald-400">{persentaseRealisasi}%</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
