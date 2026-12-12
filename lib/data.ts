export const desaData = {
  nama: "Desa Simulasi",
  kecamatan: "Kecamatan Simulasi",
  kabupaten: "Kabupaten Simulasi",
  provinsi: "Simulasi",
  kodePos: "51274",
  luas: "847 Ha",
  penduduk: "4.821 Jiwa",
  kk: "1.432 KK",
  rt: 18,
  rw: 6,
  tahunBerdiri: "1945",
  koordinat: { lat: -7.1765, lng: 109.9167 },
  telepon: "(0285) 123-4567",
  email: "desa.simulasi@batangkab.go.id",
  website: "www.simulasi.desa.id",
  alamat: "Jl. Raya Simulasi No. 1, Kec. Simulasi, Kab. Simulasi, Provinsi Simulasi 96268",
};

export const perangkatDesa = [
  {
    id: 1,
    nama: "H. Ahmad Fauzi, S.Pd",
    jabatan: "Kepala Desa",
    foto: "/images/kades.jpg",
    periode: "2021 - 2027",
    pendidikan: "S1 Pendidikan",
  },
  {
    id: 2,
    nama: "Budi Santoso",
    jabatan: "Sekretaris Desa",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
  {
    id: 3,
    nama: "Siti Rahayu",
    jabatan: "Kaur Keuangan",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
  {
    id: 4,
    nama: "Joko Purnomo",
    jabatan: "Kaur Perencanaan",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
  {
    id: 5,
    nama: "Rina Wulandari",
    jabatan: "Kaur Tata Usaha",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
  {
    id: 6,
    nama: "Suparjo",
    jabatan: "Kasi Pemerintahan",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
  {
    id: 7,
    nama: "Dewi Lestari",
    jabatan: "Kasi Kesejahteraan",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
  {
    id: 8,
    nama: "Agus Hermawan",
    jabatan: "Kasi Pelayanan",
    foto: "/images/perangkat.jpg",
    periode: "",
    pendidikan: "SMA",
  },
];

export const apbdData = {
  tahun: 2024,
  totalAnggaran: 1_875_000_000,
  totalRealisasi: 1_621_500_000,
  sumberDana: [
    {
      sumber: "Dana Desa",
      anggaran: 875_000_000,
      realisasi: 762_500_000,
      warna: "#059669",
    },
    {
      sumber: "ADD",
      anggaran: 420_000_000,
      realisasi: 378_000_000,
      warna: "#d4872a",
    },
    {
      sumber: "PAD",
      anggaran: 125_000_000,
      realisasi: 118_000_000,
      warna: "#0ea5e9",
    },
    {
      sumber: "BHPRD",
      anggaran: 285_000_000,
      realisasi: 241_000_000,
      warna: "#8b5cf6",
    },
    {
      sumber: "Bantuan Keuangan",
      anggaran: 170_000_000,
      realisasi: 122_000_000,
      warna: "#ec4899",
    },
  ],
  bidang: [
    { bidang: "Penyelenggaraan Pemerintahan", anggaran: 375_000_000, realisasi: 342_000_000 },
    { bidang: "Pembangunan Desa", anggaran: 875_000_000, realisasi: 748_000_000 },
    { bidang: "Pembinaan Kemasyarakatan", anggaran: 225_000_000, realisasi: 198_000_000 },
    { bidang: "Pemberdayaan Masyarakat", anggaran: 285_000_000, realisasi: 247_000_000 },
    { bidang: "Penanggulangan Bencana", anggaran: 115_000_000, realisasi: 86_500_000 },
  ],
};

export const beritaData = [
  {
    id: 1,
    judul: "Musyawarah Desa Penyusunan RKPDes Tahun 2025",
    kategori: "Pemerintahan",
    tanggal: "2024-12-15",
    ringkasan:
      "Desa Simulasi menggelar Musyawarah Desa (Musdes) untuk menyusun Rencana Kerja Pemerintah Desa (RKPDes) Tahun 2025 yang dihadiri seluruh elemen masyarakat.",
    gambar: "https://picsum.photos/seed/berita1/800/450",
    penulis: "Admin Desa",
  },
  {
    id: 2,
    judul: "Pelaksanaan Posyandu Balita dan Lansia Bulan Desember",
    kategori: "Kesehatan",
    tanggal: "2024-12-10",
    ringkasan:
      "Kegiatan Posyandu rutin bulan Desember 2024 berjalan lancar dengan jumlah peserta mencapai 156 balita dan 89 lansia dari seluruh RW.",
    gambar: "https://picsum.photos/seed/berita2/800/450",
    penulis: "Kader Kesehatan",
  },
  {
    id: 3,
    judul: "Pembangunan Jalan Rabat Beton Dusun Krajan Selesai",
    kategori: "Pembangunan",
    tanggal: "2024-12-05",
    ringkasan:
      "Proyek pembangunan jalan rabat beton di Dusun Krajan sepanjang 450 meter telah selesai dikerjakan dengan kualitas yang memenuhi standar teknis.",
    gambar: "https://picsum.photos/seed/berita3/800/450",
    penulis: "Tim Pembangunan",
  },
  {
    id: 4,
    judul: "Pelatihan Budidaya Jamur Tiram bagi Ibu-ibu PKK",
    kategori: "Pemberdayaan",
    tanggal: "2024-11-28",
    ringkasan:
      "Dinas Pertanian Kabupaten Batang memberikan pelatihan budidaya jamur tiram kepada 45 ibu-ibu anggota PKK Desa Simulasi.",
    gambar: "https://picsum.photos/seed/berita4/800/450",
    penulis: "Admin Desa",
  },
  {
    id: 5,
    judul: "Juara I Lomba Desa Tingkat Kecamatan 2024",
    kategori: "Prestasi",
    tanggal: "2024-11-20",
    ringkasan:
      "Desa Simulasi berhasil meraih Juara I dalam perlombaan desa tingkat kecamatan tahun 2024 dalam kategori inovasi pelayanan publik.",
    gambar: "https://picsum.photos/seed/berita5/800/450",
    penulis: "Humas Desa",
  },
  {
    id: 6,
    judul: "Program BLT-DD Tahap IV Telah Disalurkan",
    kategori: "Sosial",
    tanggal: "2024-11-15",
    ringkasan:
      "Bantuan Langsung Tunai Dana Desa (BLT-DD) Tahap IV telah disalurkan kepada 124 Keluarga Penerima Manfaat (KPM) di Desa Simulasi.",
    gambar: "https://picsum.photos/seed/berita6/800/450",
    penulis: "Admin Desa",
  },
];

export const galeriData = {
  foto: [
    { id: 1, judul: "Gotong Royong Bersih Desa", kategori: "Kegiatan", src: "https://picsum.photos/seed/gal1/600/400" },
    { id: 2, judul: "Pembangunan Jalan Desa", kategori: "Pembangunan", src: "https://picsum.photos/seed/gal2/600/400" },
    { id: 3, judul: "Panen Raya Padi", kategori: "Pertanian", src: "https://picsum.photos/seed/gal3/600/400" },
    { id: 4, judul: "Peringatan HUT RI ke-79", kategori: "Acara", src: "https://picsum.photos/seed/gal4/600/400" },
    { id: 5, judul: "Posyandu Balita", kategori: "Kesehatan", src: "https://picsum.photos/seed/gal5/600/400" },
    { id: 6, judul: "Pelatihan UMKM", kategori: "Pemberdayaan", src: "https://picsum.photos/seed/gal6/600/400" },
    { id: 7, judul: "Renovasi Balai Desa", kategori: "Pembangunan", src: "https://picsum.photos/seed/gal7/600/400" },
    { id: 8, judul: "Festival Budaya Desa", kategori: "Acara", src: "https://picsum.photos/seed/gal8/600/400" },
    { id: 9, judul: "Pasar Desa Mingguan", kategori: "Ekonomi", src: "https://picsum.photos/seed/gal9/600/400" },
    { id: 10, judul: "Wisata Alam Desa", kategori: "Wisata", src: "https://picsum.photos/seed/gal10/600/400" },
    { id: 11, judul: "Irigasi Sawah Baru", kategori: "Pembangunan", src: "https://picsum.photos/seed/gal11/600/400" },
    { id: 12, judul: "Karang Taruna Berprestasi", kategori: "Pemuda", src: "https://picsum.photos/seed/gal12/600/400" },
  ],
  video: [
    {
      id: 1,
      judul: "Profil Desa Simulasi 2024",
      youtube: "dQw4w9WgXcQ",
      thumbnail: "https://picsum.photos/seed/vid1/640/360",
    },
    {
      id: 2,
      judul: "Dokumentasi Pembangunan 2024",
      youtube: "dQw4w9WgXcQ",
      thumbnail: "https://picsum.photos/seed/vid2/640/360",
    },
  ],
};

export const potensiDesa = [
  {
    icon: "🌾",
    judul: "Pertanian",
    deskripsi: "Lahan pertanian produktif seluas 412 Ha menghasilkan padi, jagung, dan sayuran berkualitas tinggi.",
    angka: "412 Ha",
    label: "Lahan Produktif",
  },
  {
    icon: "🍄",
    judul: "UMKM Jamur",
    deskripsi: "Sentra budidaya jamur tiram dengan 28 kelompok usaha yang telah dipasarkan hingga tingkat provinsi.",
    angka: "28",
    label: "Kelompok Usaha",
  },
  {
    icon: "🏞️",
    judul: "Wisata Alam",
    deskripsi: "Kawasan wisata alam Curug Simulasi yang menarik wisatawan lokal maupun mancanegara.",
    angka: "2.500+",
    label: "Wisatawan/Tahun",
  },
  {
    icon: "🐟",
    judul: "Budidaya Ikan",
    deskripsi: "Kolam ikan lele dan nila dengan kapasitas produksi 15 ton per bulan yang dipasarkan ke berbagai kota.",
    angka: "15 Ton",
    label: "Produksi/Bulan",
  },
];

// lib/data.ts

export interface PerangkatDesa {
  id: string;
  nama: string;
  jabatan: string;
  nip?: string;
  foto: string;
}

export interface KategoriAnggaran {
  kategori: string;
  anggaran: number;
  realisasi: number;
  warna: string;
}

export interface APBDTahunan {
  tahun: number;
  totalPendapatan: number;
  totalBelanja: number;
  pembiayaanNetto: number;
  pendapatan: KategoriAnggaran[];
  belanja: KategoriAnggaran[];
}

export interface ArtikelBerita {
  id: string;
  slug: string;
  judul: string;
  ringkasan: string;
  konten: string;
  kategori: 'Pemerintahan' | 'Pembangunan' | 'Sosial' | 'Pengumuman';
  tanggal: string;
  penulis: string;
  gambar: string;
}

export interface LayananPublik {
  id: string;
  namaLayanan: string;
  deskripsi: string;
  estimasiWaktu: string;
  biaya: string;
  persyaratan: string[];
}

// ==========================================
// 1. INFORMASI UMUM DESA
// ==========================================
export const PROFIL_DESA = {
  nama: 'Desa Sukamaju',
  kecamatan: 'Kecamatan Maju Jaya',
  kabupaten: 'Kabupaten Nusantara',
  provinsi: 'Jawa Barat',
  kodePos: '40123',
  email: 'kontak@desasukamaju.desa.id',
  telepon: '(022) 1234-5678',
  alamat: 'Jl. Raya Sukamaju No. 01, Kec. Maju Jaya, Kab. Nusantara',
  visi: 'Terwujudnya Desa Sukamaju yang Mandiri, Transparan, Sejahtera, dan Berbasis Digital pada Tahun 2030.',
  misi: [
    'Meningkatkan tata kelola pemerintahan desa yang bersih, transparan, dan akuntabel.',
    'Mempercepat pembangunan infrastruktur desa yang merata dan berkelanjutan.',
    'Mendorong pemberdayaan ekonomi masyarakat melalui UMKM dan digitalisasi desa.',
    'Meningkatkan kualitas pelayanan publik yang cepat, mudah, dan ramah warga.',
  ],
  statistik: {
    luasWilayah: '450 Ha',
    jumlahPenduduk: 5420,
    jumlahKK: 1680,
    jumlahDusun: 4,
    jumlahRW: 12,
    jumlahRT: 48,
  },
  koordinatMaps: {
    lat: -6.917464,
    lng: 107.619123,
  },
};

// ==========================================
// 2. STRUKTUR PEMERINTAHAN DESA
// ==========================================
export const PERANGKAT_DESA: PerangkatDesa[] = [
  {
    id: '1',
    nama: 'H. Ahmad Sudrajat, S.IP.',
    jabatan: 'Kepala Desa',
    foto: 'https://unsplash.com',
  },
  {
    id: '2',
    nama: 'Siti Aminah, S.E.',
    jabatan: 'Sekretaris Desa',
    nip: '19880512 201503 2 004',
    foto: 'https://unsplash.com',
  },
  {
    id: '3',
    nama: 'Budi Santoso, S.Kom.',
    jabatan: 'Kaur Keuangan',
    foto: 'https://unsplash.com',
  },
  {
    id: '4',
    nama: 'Rina Marlina',
    jabatan: 'Kasi Pelayanan & Kesejahteraan',
    foto: 'https://unsplash.com',
  },
];

// ==========================================
// 3. DATA APBD MULTI-TAHUN (TRANSPARANSI ANGGARAN)
// ==========================================
export const DATA_APBD: APBDTahunan[] = [
  {
    tahun: 2026,
    totalPendapatan: 1850000000,
    totalBelanja: 1810000000,
    pembiayaanNetto: 40000000,
    pendapatan: [
      { kategori: 'Dana Desa (DD)', anggaran: 1050000000, realisasi: 980000000, warna: '#10b981' },
      { kategori: 'Alokasi Dana Desa (ADD)', anggaran: 520000000, realisasi: 520000000, warna: '#3b82f6' },
      { kategori: 'Bagi Hasil Pajak & Retribusi', anggaran: 180000000, realisasi: 165000000, warna: '#f59e0b' },
      { kategori: 'Pendapatan Asli Desa (PADes)', anggaran: 100000000, realisasi: 92000000, warna: '#8b5cf6' },
    ],
    belanja: [
      { kategori: 'Penyelenggaraan Pemerintahan', anggaran: 580000000, realisasi: 560000000, warna: '#3b82f6' },
      { kategori: 'Pelaksanaan Pembangunan Desa', anggaran: 750000000, realisasi: 710000000, warna: '#10b981' },
      { kategori: 'Pembinaan Kemasyarakatan', anggaran: 210000000, realisasi: 195000000, warna: '#f59e0b' },
      { kategori: 'Pemberdayaan Masyarakat', anggaran: 170000000, realisasi: 160000000, warna: '#8b5cf6' },
      { kategori: 'Penanggulangan Bencana & Mendesak', anggaran: 100000000, realisasi: 85000000, warna: '#ef4444' },
    ],
  },
  {
    tahun: 2025,
    totalPendapatan: 1720000000,
    totalBelanja: 1695000000,
    pembiayaanNetto: 25000000,
    pendapatan: [
      { kategori: 'Dana Desa (DD)', anggaran: 980000000, realisasi: 980000000, warna: '#10b981' },
      { kategori: 'Alokasi Dana Desa (ADD)', anggaran: 490000000, realisasi: 490000000, warna: '#3b82f6' },
      { kategori: 'Bagi Hasil Pajak & Retribusi', anggaran: 160000000, realisasi: 158000000, warna: '#f59e0b' },
      { kategori: 'Pendapatan Asli Desa (PADes)', anggaran: 90000000, realisasi: 88500000, warna: '#8b5cf6' },
    ],
    belanja: [
      { kategori: 'Penyelenggaraan Pemerintahan', anggaran: 540000000, realisasi: 538000000, warna: '#3b82f6' },
      { kategori: 'Pelaksanaan Pembangunan Desa', anggaran: 710000000, realisasi: 705000000, warna: '#10b981' },
      { kategori: 'Pembinaan Kemasyarakatan', anggaran: 195000000, realisasi: 190000000, warna: '#f59e0b' },
      { kategori: 'Pemberdayaan Masyarakat', anggaran: 150000000, realisasi: 148000000, warna: '#8b5cf6' },
      { kategori: 'Penanggulangan Bencana & Mendesak', anggaran: 100000000, realisasi: 94000000, warna: '#ef4444' },
    ],
  },
];

// ==========================================
// 4. LAYANAN PUBLIK & PERSYARATAN SURAT
// ==========================================
export const LAYANAN_PUBLIK: LayananPublik[] = [
  {
    id: 'sktm',
    namaLayanan: 'Surat Keterangan Tidak Mampu (SKTM)',
    deskripsi: 'Dokumen pengantar untuk keperluan keringanan biaya pendidikan, kesehatan, atau bantuan sosial.',
    estimasiWaktu: '1 Hari Kerja',
    biaya: 'Gratis (Rp 0)',
    persyaratan: [
      'Surat Pengantar RT dan RW setempat',
      'Fotokopi KTP dan Kartu Keluarga (KK)',
      'Surat Pernyataan Tidak Mampu bermeterai Rp 10.000',
    ],
  },
  {
    id: 'sku',
    namaLayanan: 'Surat Keterangan Usaha (SKU)',
    deskripsi: 'Keterangan resmi domisili dan keberadaan usaha mikro/kecil warga untuk pengajuan permodalan atau izin.',
    estimasiWaktu: '1 Hari Kerja',
    biaya: 'Gratis (Rp 0)',
    persyaratan: [
      'Surat Pengantar RT dan RW setempat',
      'Fotokopi KTP pemohon',
      'Foto tempat usaha atau bukti kepemilikan usaha',
    ],
  },
  {
    id: 'domisili',
    namaLayanan: 'Surat Keterangan Domisili Warga',
    deskripsi: 'Surat keterangan tempat tinggal sementara maupun tetap bagi warga di wilayah Desa Sukamaju.',
    estimasiWaktu: '30 Menit',
    biaya: 'Gratis (Rp 0)',
    persyaratan: [
      'Surat Pengantar RT dan RW setempat',
      'Fotokopi KTP dan Kartu Keluarga (KK)',
      'Pas foto ukuran 3x4 (2 lembar) bagi pendatang baru',
    ],
  },
];

// ==========================================
// 5. BERITA & PENGUMUMAN DESA
// ==========================================
export const BERITA_DESA: ArtikelBerita[] = [
  {
    id: '1',
    slug: 'musyawarah-perencanaan-pembangunan-desa-2026',
    judul: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) Tahun 2026',
    ringkasan: 'Pemerintah Desa Sukamaju bersama BPD dan tokoh masyarakat menyepakati prioritas pembangunan infrastruktur dan digitalisasi layanan.',
    konten: 'Pemerintah Desa Sukamaju telah sukses menyelenggarakan Musrenbangdes yang dihadiri oleh perwakilan seluruh dusun, BPD, LPM, serta tokoh pemuda...',
    kategori: 'Pemerintahan',
    tanggal: '2026-11-18',
    penulis: 'Admin Desa',
    gambar: 'https://unsplash.com',
  },
  {
    id: '2',
    slug: 'perbaikan-irigasi-pertanian-dusun-mekarsari',
    judul: 'Pembangunan Saluran Irigasi Tersier Dusun Mekarsari Rampung 100%',
    ringkasan: 'Proyek padat karya tunai desa berhasil menyelesaikan saluran irigasi sepanjang 450 meter untuk mengairi 65 hektar sawah warga.',
    konten: 'Melalui alokasi Dana Desa tahap kedua, pembangunan saluran irigasi tersier di Dusun Mekarsari kini telah selesai dan siap dimanfaatkan kelompok tani...',
    kategori: 'Pembangunan',
    tanggal: '2026-12-02',
    penulis: 'Kasi Kesejahteraan',
    gambar: 'https://unsplash.com',
  },
];

// ==========================================
// 6. HELPER FUNCTIONS (FORMAT & EKSPOR DATA)
// ==========================================
export function formatRupiah(angka: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
}

export function generateAPBDCSV(apbd: APBDTahunan): string {
  const rows = [
    ['Tahun', 'Jenis', 'Kategori', 'Anggaran (IDR)', 'Realisasi (IDR)', 'Persentase (%)'],
    ...apbd.pendapatan.map((item) => [
      apbd.tahun,
      'Pendapatan',
      `"${item.kategori}"`,
      item.anggaran,
      item.realisasi,
      ((item.realisasi / item.anggaran) * 100).toFixed(2),
    ]),
    ...apbd.belanja.map((item) => [
      apbd.tahun,
      'Belanja',
      `"${item.kategori}"`,
      item.anggaran,
      item.realisasi,
      ((item.realisasi / item.anggaran) * 100).toFixed(2),
    ]),
  ];

  return rows.map((row) => row.join(',')).join('\n');
}
