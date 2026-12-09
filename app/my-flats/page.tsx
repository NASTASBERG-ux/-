import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { PhoneShell } from "@/components/phone-shell";
import { createClient } from "@/lib/supabase/server";
import { homePathForRole, isRole } from "@/lib/auth";

export default async function MyFlatsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  const role = isRole(profile?.role) ? profile.role : "tenant";
  if (role !== "landlord") {
    redirect(homePathForRole(role));
  }

  const name = profile?.full_name?.trim() || "Арендодатель";

  return (
    <PhoneShell activeTab="profile">
      <div className="flex flex-1 flex-col px-screen pb-8 pt-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-screen-title font-bold">Мои квартиры</h1>
            <p className="mt-2 text-subtitle text-muted">{name}</p>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-8 rounded-card border border-muted/40 bg-surface px-5 py-6 text-center">
          <h2 className="text-section font-bold text-text">Пока нет квартир</h2>
          <p className="mt-3 text-subtitle leading-snug text-muted">
            Здесь будут ваши квартиры и документы. Добавление квартир подключим на следующем шаге.
          </p>
        </div>
      </div>
    </PhoneShell>
  );
}
