import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Вход — Карта переезда",
  description: "Вход в приложение Карта переезда",
};

type Role = "tenant" | "landlord";
type LoginState = "default" | "error" | "success";

interface LoginPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function resolveLoginState(value: string | string[] | undefined): LoginState {
  if (value === "error" || value === "success") {
    return value;
  }
  return "default";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const roleParam = params.role;
  const role: Role = roleParam === "landlord" ? "landlord" : "tenant";
  const state = resolveLoginState(params.state);

  return <LoginForm role={role} state={state} />;
}
