import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { homePathForRole, isRole, type Role } from "@/lib/auth";

async function getRoleByUserId(userId: string): Promise<Role> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (isRole(data?.role)) {
    return data.role;
  }

  return "tenant";
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      const role = await getRoleByUserId(data.user.id);
      return NextResponse.redirect(new URL(homePathForRole(role), url.origin));
    }
  }

  return NextResponse.redirect(new URL("/login", url.origin));
}
