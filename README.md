# 🌿 Desa Sukamaju — Website Company Profile Desa

Website statis modern untuk profil desa berbasis Next.js 15, TypeScript, Tailwind CSS v4, dengan fitur darkmode, animasi framer-motion, dan chart interaktif.

## 🚀 Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Buka di browser
# http://localhost:3000
```

## 📦 Build untuk Production

```bash
npm run build
npm start
```

## 🏗️ Teknologi

| Tech | Version | Keterangan |
|------|---------|-----------|
| Next.js | 15.x (App Router) | Framework utama |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | v4 | Styling |
| next-themes | ^0.4 | Dark/Light mode |
| framer-motion | ^11 | Animasi |
| recharts | ^2 | Chart APBD |
| lucide-react | ^0.469 | Icon |
| embla-carousel-react | ^8 | Carousel |

## 📁 Struktur Proyek

```
desa-profile/
├── app/
│   ├── layout.tsx              # Root layout + font
│   ├── page.tsx                # Beranda
│   ├── globals.css             # Tailwind v4 + custom tokens
│   ├── profil/                 # Profil Desa
│   ├── pemerintahan/           # Pemerintahan Desa
│   ├── apbd/                   # APBD & Chart
│   ├── berita/                 # Berita & Detail
│   ├── galeri/                 # Galeri Foto & Video
│   └── kontak/                 # Kontak & Maps
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigasi responsif
│   │   └── Footer.tsx          # Footer lengkap
│   ├── sections/               # Sections halaman Beranda
│   ├── ui/
│   │   └── index.tsx           # Komponen UI reusable
│   └── ThemeProvider.tsx       # next-themes wrapper
└── lib/
    └── data.ts                 # Data statis desa
```

## 🎨 Fitur

- ✅ **7 Halaman lengkap**: Beranda, Profil, Pemerintahan, APBD, Berita, Galeri, Kontak
- ✅ **Dark Mode** dengan next-themes
- ✅ **Hero Carousel** dengan autoplay & navigasi
- ✅ **Animasi** dengan framer-motion (scroll reveal, stagger, transitions)
- ✅ **Chart APBD** interaktif (Pie, Bar, Horizontal Bar) dengan recharts
- ✅ **Galeri** dengan lightbox dan filter kategori
- ✅ **Berita** dengan filter kategori dan pencarian
- ✅ **Peta** Google Maps embed
- ✅ **Formulir Kontak** interaktif
- ✅ **Responsif** untuk semua ukuran layar
- ✅ **Murni Tailwind CSS** — tidak ada inline style

## ✏️ Cara Kustomisasi Data

Edit file `lib/data.ts` untuk mengubah:
- Nama dan info desa
- Data perangkat desa
- Data APBD
- Artikel berita
- Galeri foto

## 📝 Catatan

- Gambar menggunakan placeholder dari `picsum.photos` dan `unsplash.com`
- Ganti dengan gambar asli desa untuk penggunaan produksi
- Data APBD bersifat demonstrasi, sesuaikan dengan data riil
