import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  AiIcon,
  ChatIcon,
  FeedIcon,
  HomeIcon,
  ProfileIcon,
} from "@/components/icons";

export type NavTab = "feed" | "ai" | "home" | "chats" | "profile";

const navItems = [
  { id: "feed", label: "Лента", icon: FeedIcon },
  { id: "ai", label: "ИИ", icon: AiIcon },
  { id: "home", label: "Главная", icon: HomeIcon },
  { id: "chats", label: "Чаты", icon: ChatIcon },
  { id: "profile", label: "Профиль", icon: ProfileIcon },
] as const;

export function BottomNav({ activeTab }: { activeTab?: NavTab }) {
  return (
    <nav className="bottom-nav" aria-label="Нижнее меню">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = item.id === activeTab;
        const className = cn("nav-item", active && "nav-item--active");
        const content = (
          <>
            <span className="nav-icon-wrap">
              {active && item.id === "home" ? (
                <span className="nav-home-halo" aria-hidden />
              ) : null}
              <span className="nav-icon">
                <Icon />
              </span>
            </span>
            <span className="nav-label">{item.label}</span>
          </>
        );

        if (item.id === "home") {
          return (
            <Link
              key={item.id}
              href="/"
              className={className}
              aria-current={active ? "page" : undefined}
            >
              {content}
            </Link>
          );
        }

        return (
          <span key={item.id} className={className} aria-disabled="true">
            {content}
          </span>
        );
      })}
    </nav>
  );
}
