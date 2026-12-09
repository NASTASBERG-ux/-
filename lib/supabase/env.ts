export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )?.trim();

  if (!url || !anonKey) {
    throw new Error(
      "Не настроен Supabase: добавьте NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_ANON_KEY (или NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) в .env.local (значения из Supabase Dashboard → Settings → API).",
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error(
      "Неверный NEXT_PUBLIC_SUPABASE_URL в .env.local. Нужна полная ссылка вида https://ВАШ-ПРОЕКТ.supabase.co (из Supabase Dashboard → Settings → API).",
    );
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error(
      "Неверный NEXT_PUBLIC_SUPABASE_URL в .env.local. Ссылка должна начинаться с https://",
    );
  }

  return { url: parsedUrl.toString().replace(/\/$/, ""), anonKey };
}
