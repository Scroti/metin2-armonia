import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ClientEffects } from "@/components/ClientEffects";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.serverName} | Server privat Metin2 Classic`,
    template: `%s | ${siteConfig.serverName}`,
  },
  description: siteConfig.description,
  keywords: [
    "metin2",
    "armonia",
    "server privat",
    "metin2 classic",
    "metin2 romania",
  ],
  openGraph: {
    title: siteConfig.serverName,
    description: siteConfig.description,
    type: "website",
    locale: "ro_RO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={cinzel.variable}>
      <body className={`${cinzel.className} antialiased`}>
        <ClientEffects />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
