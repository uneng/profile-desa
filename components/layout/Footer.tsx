import Link from "next/link";
import { Leaf, MapPin, Phone, Mail, Globe, Facebook, Instagram, Youtube } from "lucide-react";
import { desaData } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-emerald-950 dark:bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-white">{desaData.nama}</div>
                <div className="text-xs text-emerald-300">{desaData.kecamatan}</div>
              </div>
            </div>
            <p className="text-sm text-emerald-200/70 leading-relaxed font-body mb-6">
              Website resmi {desaData.nama}, {desaData.kabupaten}, {desaData.provinsi}. Melayani dengan sepenuh hati untuk kemajuan desa.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-emerald-500 flex items-center justify-center transition-colors duration-200">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-emerald-500 flex items-center justify-center transition-colors duration-200">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-emerald-500 flex items-center justify-center transition-colors duration-200">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Navigasi</h4>
            <ul className="space-y-2">
              {[
                ["Beranda", "/"],
                ["Profil Desa", "/profil"],
                ["Pemerintahan", "/pemerintahan"],
                ["APBD Desa", "/apbd"],
                ["Berita & Informasi", "/berita"],
                ["Galeri", "/galeri"],
                ["Kontak", "/kontak"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-emerald-200/70 hover:text-emerald-400 transition-colors duration-200 font-body">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Layanan</h4>
            <ul className="space-y-2">
              {[
                "Surat Keterangan",
                "Surat Pengantar",
                "Kartu Keluarga",
                "Keterangan Usaha",
                "Keterangan Domisili",
                "Keterangan Tidak Mampu",
                "Info PPID",
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-emerald-200/70 font-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-emerald-200/70 font-body">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>{desaData.alamat}</span>
              </li>
              <li className="flex gap-3 text-sm text-emerald-200/70 font-body">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{desaData.telepon}</span>
              </li>
              <li className="flex gap-3 text-sm text-emerald-200/70 font-body">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{desaData.email}</span>
              </li>
              <li className="flex gap-3 text-sm text-emerald-200/70 font-body">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{desaData.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-emerald-200/50 font-body">
            © 2024 {desaData.nama}. Hak cipta dilindungi undang-undang.
          </p>
          <p className="text-xs text-emerald-200/50 font-body">
            Dikembangkan oleh Tim IT {desaData.nama}
          </p>
        </div>
      </div>
    </footer>
  );
}
