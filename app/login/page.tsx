import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Вход — Карта переезда",
  description: "Вход в приложение Карта переезда",
};

type Role = "tenant" | "landlord";

interface LoginPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const roleParam = params.role;
  const role: Role = roleParam === "landlord" ? "landlord" : "tenant";

  return <LoginForm role={role} />;
}
