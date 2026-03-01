import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { GaleriContent } from "./GaleriContent";

export const metadata: Metadata = { title: "Galeri" };

export default function GaleriPage() {
  return (
    <>
      <PageHeader
        title="Galeri"
        subtitle="Dokumentasi foto dan video kegiatan serta pembangunan Desa Simulasi"
        breadcrumb={["Beranda", "Galeri"]}
      />
      <GaleriContent />
    </>
  );
}
