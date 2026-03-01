import { HeroSection } from "@/components/sections/HeroSection";
import { SambutanSection } from "@/components/sections/SambutanSection";
import { ProfilRingkasSection } from "@/components/sections/ProfilRingkasSection";
import { PotensiSection } from "@/components/sections/PotensiSection";
import { BeritaHighlightSection } from "@/components/sections/BeritaHighlightSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SambutanSection />
      <ProfilRingkasSection />
      <PotensiSection />
      <BeritaHighlightSection />
    </>
  );
}
