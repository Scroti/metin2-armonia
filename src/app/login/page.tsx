import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Autentificare",
  description: `Login cont jucător ${siteConfig.serverName}.`,
};

export default function LoginPage() {
  return <LoginForm />;
}
