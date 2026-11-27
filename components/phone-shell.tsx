import type { ReactNode } from "react";
import { BottomNav, type NavTab } from "@/components/bottom-nav";

export function PhoneShell({
  children,
  activeTab,
}: {
  children: ReactNode;
  activeTab?: NavTab;
}) {
  return (
    <div className="app-frame">
      <main className="flex flex-1 flex-col">{children}</main>
      <BottomNav activeTab={activeTab} />
    </div>
  );
}
