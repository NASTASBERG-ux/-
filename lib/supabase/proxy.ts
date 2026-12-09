import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { homePathForRole, isRole, type Role } from "@/lib/auth";
import { getSupabaseEnv } from "@/lib/supabase/env";

async function getRole(
  supabase: SupabaseClient,
  userId: string,
): Promise<Role> {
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

function redirectWithCookies(
  request: NextRequest,
  supabaseResponse: NextResponse,
  path: string,
) {
  const url = request.nextUrl.clone();
  url.pathname = path;
  url.search = "";
  const response = NextResponse.redirect(url);
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    response.cookies.set(cookie);
  });
  return response;
}

export async function updateSession(request: NextRequest) {
  const { url, anonKey } = getSupabaseEnv();
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isLoginPage = pathname.startsWith("/login");
  const isProtectedPage =
    pathname === "/" ||
    pathname.startsWith("/documents") ||
    pathname.startsWith("/my-flats");

  if (!user && isProtectedPage) {
    return redirectWithCookies(request, supabaseResponse, "/login");
  }

  if (user) {
    const role = await getRole(supabase, user.id);

    if (isLoginPage) {
      return redirectWithCookies(request, supabaseResponse, homePathForRole(role));
    }

    if (role === "landlord" && pathname === "/") {
      return redirectWithCookies(request, supabaseResponse, "/my-flats");
    }

    if (role === "tenant" && pathname.startsWith("/my-flats")) {
      return redirectWithCookies(request, supabaseResponse, "/");
    }
  }

  return supabaseResponse;
}
