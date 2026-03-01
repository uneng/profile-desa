import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { PemerintahanContent } from "./PemerintahanContent";

export const metadata: Metadata = { title: "Pemerintahan Desa" };

export default function PemerintahanPage() {
  return (
    <>
      <PageHeader
        title="Pemerintahan Desa"
        subtitle="Profil kepala desa, struktur organisasi, dan perangkat Desa Simulasi"
        breadcrumb={["Beranda", "Pemerintahan"]}
      />
      <PemerintahanContent />
    </>
  );
}
