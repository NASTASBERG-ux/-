import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { createClient } from "@/lib/supabase/server";
import { homePathForRole, isRole, type Role } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Вход — Карта переезда",
  description: "Вход в приложение Карта переезда",
};

interface LoginPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    const role: Role = isRole(profile?.role) ? profile.role : "tenant";
    redirect(homePathForRole(role));
  }

  const params = await searchParams;
  const roleParam = params.role;
  const role: Role = roleParam === "landlord" ? "landlord" : "tenant";

  return <LoginForm role={role} />;
}
