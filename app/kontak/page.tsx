import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { KontakContent } from "./KontakContent";

export const metadata: Metadata = { title: "Kontak" };

export default function KontakPage() {
  return (
    <>
      <PageHeader
        title="Kontak & Lokasi"
        subtitle="Hubungi kami atau kunjungi kantor Desa Simulasi untuk pelayanan langsung"
        breadcrumb={["Beranda", "Kontak"]}
      />
      <KontakContent />
    </>
  );
}
