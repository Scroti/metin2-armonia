import type { Metadata } from "next";
import { RegisterForm } from "@/components/RegisterForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Înregistrare",
  description: `Creează cont pe ${siteConfig.serverName} și intră în joc.`,
};

export default function RegisterPage() {
  return <RegisterForm />;
}
