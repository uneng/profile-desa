import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { BeritaContent } from "./BeritaContent";

export const metadata: Metadata = { title: "Berita & Informasi" };

export default function BeritaPage() {
  return (
    <>
      <PageHeader
        title="Berita & Informasi"
        subtitle="Kumpulan berita terkini, pengumuman, dan dokumentasi kegiatan Desa Simulasi"
        breadcrumb={["Beranda", "Berita"]}
      />
      <BeritaContent />
    </>
  );
}
