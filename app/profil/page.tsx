import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { ProfilContent } from "./ProfilContent";

export const metadata: Metadata = { title: "Profil Desa" };

export default function ProfilPage() {
  return (
    <>
      <PageHeader
        title="Profil Desa"
        subtitle="Mengenal lebih dekat sejarah, visi misi, dan data umum Desa Simulasi"
        breadcrumb={["Beranda", "Profil Desa"]}
      />
      <ProfilContent />
    </>
  );
}
