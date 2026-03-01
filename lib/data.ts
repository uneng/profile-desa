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
