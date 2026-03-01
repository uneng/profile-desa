import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { desaData } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    template: `%s | ${desaData.nama}`,
    default: `${desaData.nama} - ${desaData.kecamatan}, ${desaData.kabupaten}`,
  },
  description: `Website resmi ${desaData.nama}, ${desaData.kecamatan}, ${desaData.kabupaten}, ${desaData.provinsi}.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-surface text-base-primary antialiased">
        <ThemeProvider>
          <div className="grain">
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
