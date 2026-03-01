import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { beritaData } from "@/lib/data";
import { BeritaDetailContent } from "./BeritaDetailContent";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const berita = beritaData.find((b) => b.id === Number(id));
  if (!berita) return { title: "Berita tidak ditemukan" };
  return { title: berita.judul };
}

export async function generateStaticParams() {
  return beritaData.map((b) => ({ id: String(b.id) }));
}

export default async function BeritaDetailPage({ params }: Props) {
  const { id } = await params;
  const berita = beritaData.find((b) => b.id === Number(id));
  if (!berita) notFound();
  return <BeritaDetailContent berita={berita} />;
}
