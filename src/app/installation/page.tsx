import type { Metadata } from "next";
import { InstallationContent } from "@/components/InstallationContent";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Instalare & Download",
  description: `Descarcă clientul ${siteConfig.serverName} și urmează ghidul de instalare pas cu pas.`,
};

export default function InstallationPage() {
  return <InstallationContent />;
}
