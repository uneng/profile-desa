"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe, Clock, Send, Facebook, Instagram, Youtube } from "lucide-react";
import { desaData } from "@/lib/data";
import { useState } from "react";

export function KontakContent() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nama: "", email: "", subjek: "", pesan: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-surface">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="font-display text-2xl font-bold text-base-primary mb-6">Informasi Kontak</h2>

                {[
                  {
                    icon: MapPin,
                    label: "Alamat",
                    value: desaData.alamat,
                    color: "text-emerald-600 dark:text-emerald-400",
                    bg: "bg-emerald-50 dark:bg-emerald-900/30",
                  },
                  {
                    icon: Phone,
                    label: "Telepon",
                    value: desaData.telepon,
                    color: "text-blue-600 dark:text-blue-400",
                    bg: "bg-blue-50 dark:bg-blue-900/30",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: desaData.email,
                    color: "text-orange-600 dark:text-orange-400",
                    bg: "bg-orange-50 dark:bg-orange-900/30",
                  },
                  {
                    icon: Globe,
                    label: "Website",
                    value: desaData.website,
                    color: "text-purple-600 dark:text-purple-400",
                    bg: "bg-purple-50 dark:bg-purple-900/30",
                  },
                ].map((contact) => (
                  <div key={contact.label} className="flex gap-4 p-4 bg-surface-2 border border-surface rounded-2xl">
                    <div className={`w-10 h-10 rounded-xl ${contact.bg} flex items-center justify-center shrink-0`}>
                      <contact.icon className={`w-5 h-5 ${contact.color}`} />
                    </div>
                    <div>
                      <div className="font-body text-xs text-base-secondary mb-0.5">{contact.label}</div>
                      <div className="font-body text-sm font-medium text-base-primary">{contact.value}</div>
                    </div>
                  </div>
                ))}

                {/* Jam Pelayanan */}
                <div className="p-4 bg-surface-2 border border-surface rounded-2xl">
                  <div className="flex gap-3 items-center mb-3">
                    <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-body text-sm font-semibold text-base-primary">Jam Pelayanan</span>
                  </div>
                  <div className="space-y-1.5 font-body text-sm">
                    {[
                      ["Senin - Kamis", "08:00 - 15:00 WIB"],
                      ["Jumat", "08:00 - 11:00 WIB"],
                      ["Sabtu - Minggu", "Tutup"],
                    ].map(([hari, jam]) => (
                      <div key={hari} className="flex justify-between">
                        <span className="text-base-secondary">{hari}</span>
                        <span className="font-medium text-base-primary">{jam}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social */}
                <div className="p-4 bg-surface-2 border border-surface rounded-2xl">
                  <div className="font-body text-sm font-semibold text-base-primary mb-3">Media Sosial</div>
                  <div className="flex gap-3">
                    {[Facebook, Instagram, Youtube].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 dark:hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h2 className="font-display text-2xl font-bold text-base-primary mb-6">Kirim Pesan</h2>

              {submitted ? (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="font-display text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">Pesan Terkirim!</h3>
                  <p className="font-body text-sm text-base-secondary">Terima kasih atas pesan Anda. Kami akan menghubungi Anda secepatnya.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-body text-sm font-medium text-base-primary mb-1.5">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={form.nama}
                        onChange={(e) => setForm({ ...form, nama: e.target.value })}
                        placeholder="Masukkan nama Anda"
                        className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-surface font-body text-sm text-base-primary placeholder:text-base-secondary focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-sm font-medium text-base-primary mb-1.5">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="email@contoh.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-surface font-body text-sm text-base-primary placeholder:text-base-secondary focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-base-primary mb-1.5">Subjek</label>
                    <input
                      type="text"
                      required
                      value={form.subjek}
                      onChange={(e) => setForm({ ...form, subjek: e.target.value })}
                      placeholder="Subjek pesan Anda"
                      className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-surface font-body text-sm text-base-primary placeholder:text-base-secondary focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-base-primary mb-1.5">Pesan</label>
                    <textarea
                      required
                      rows={6}
                      value={form.pesan}
                      onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                      placeholder="Tuliskan pesan Anda di sini..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-surface font-body text-sm text-base-primary placeholder:text-base-secondary focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-body font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-emerald-500/30"
                  >
                    <Send className="w-4 h-4" />
                    Kirim Pesan
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <h2 className="font-display text-2xl font-bold text-base-primary mb-6">Lokasi Kantor Desa</h2>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-surface">
              <iframe
                src={`https://maps.google.com/maps?q=${desaData.koordinat.lat},${desaData.koordinat.lng}&z=16&output=embed`}
                width="100%"
                height="400"
                loading="lazy"
                className="w-full"
                title="Lokasi Kantor Desa Simulasi"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
