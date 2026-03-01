import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { APBDContent } from "./APBDContent";

export const metadata: Metadata = { title: "APBD Desa" };

export default function APBDPage() {
  return (
    <>
      <PageHeader
        title="APBD Desa"
        subtitle="Anggaran Pendapatan dan Belanja Desa Simulasi Tahun Anggaran 2024"
        breadcrumb={["Beranda", "APBD Desa"]}
      />
      <APBDContent />
    </>
  );
}
