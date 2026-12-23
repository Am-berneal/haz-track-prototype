"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  AlertTriangle,
  ShieldAlert,
  Trophy,
  MapPin,
  FileStack,
  Settings as SettingsIcon,
} from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { TranslationKey } from "@/lib/i18n/translations";

const NAV_ITEMS: { href: string; labelKey: TranslationKey; icon: typeof LayoutDashboard }[] = [
  { href: "/", labelKey: "navDashboard", icon: LayoutDashboard },
  { href: "/report/new", labelKey: "navReportHazard", icon: AlertTriangle },
  { href: "/report/near-miss", labelKey: "navReportNearMiss", icon: ShieldAlert },
  { href: "/leaderboard", labelKey: "navLeaderboard", icon: Trophy },
  { href: "/map", labelKey: "navMap", icon: MapPin },
  { href: "/my-reports", labelKey: "navMyReports", icon: FileStack },
  { href: "/settings", labelKey: "navSettings", icon: SettingsIcon },
];

export function NavBar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/85 bg-white/95 border-b border-maroon-100 shadow-[0_1px_3px_rgba(23,20,18,0.06)]">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 flex items-center gap-1 overflow-x-auto no-scrollbar">
        <Link
          href="/"
          className="shrink-0 pr-3 py-3 font-bold text-maroon-700 text-sm tracking-tight transition-transform hover:scale-[1.03] active:scale-95"
        >
          Haz-Track
        </Link>

        <div className="flex items-center gap-0.5 flex-1 min-w-0">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative shrink-0 px-2.5 py-3 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium whitespace-nowrap group"
              >
                <Icon
                  size={15}
                  className={`shrink-0 transition-all duration-200 ${
                    active
                      ? "text-maroon-700 scale-110"
                      : "text-neutral-400 group-hover:text-maroon-500 group-hover:scale-105"
                  }`}
                />
                <span
                  className={`hidden md:inline transition-colors duration-200 ${
                    active ? "text-maroon-700" : "text-neutral-500 group-hover:text-maroon-600"
                  }`}
                >
                  {t(item.labelKey)}
                </span>
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-1 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-maroon-700 to-gold-500"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="shrink-0 pl-2">
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
}
