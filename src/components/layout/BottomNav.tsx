
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Wallet,
  CheckSquare,
  Utensils,
  Plus,
  Settings,
  ShoppingCart,
  Cookie,
  Clapperboard,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mainNavItems = [
  { to: "/dashboard", icon: Home, label: "Home" },
  { to: "/money", icon: Wallet, label: "Money" },
  { to: "/meal-plans", icon: Utensils, label: "Meals" },
  { to: "/chores", icon: CheckSquare, label: "Chores" },
];

const fabNavItems = [
  { to: "/shopping", icon: ShoppingCart, label: "Shopping" },
  { to: "/cookie-jar", icon: Cookie, label: "Cookie Jar" },
  { to: "/movie-sessions", icon: Clapperboard, label: "Movie Sessions" },
  { to: "/notifications", icon: Bell, label: "Notifications" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

const NavItem = ({
  to,
  icon: Icon,
  label,
  isActive,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  isActive: boolean;
}) => (
  <Link
    href={to}
    className={cn(
      "flex flex-col items-center gap-1 text-text-tertiary transition-colors duration-200",
      isActive ? "text-primary" : "hover:text-foreground"
    )}
  >
    <Icon className="h-5 w-5" strokeWidth={isActive ? 2.25 : 1.75} />
    <span className="text-[11px] font-medium tracking-tight">{label}</span>
  </Link>
);

const FabNavItem = ({
  to,
  icon: Icon,
  label,
  onClick,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}) => (
  <Link
    href={to}
    onClick={onClick}
    className="flex w-full items-center gap-4 rounded-lg bg-secondary/80 p-3 text-left transition-colors hover:bg-secondary"
  >
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background">
      <Icon className="h-4 w-4 text-secondary-foreground" />
    </div>
    <span className="font-medium text-foreground">{label}</span>
  </Link>
);

export function BottomNav() {
  const pathname = usePathname();
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);

  const leftItems = mainNavItems.slice(0, 2);
  const rightItems = mainNavItems.slice(2);

  const isNavItemActive = (to: string) => {
    if (to === "/dashboard") return pathname === "/" || pathname === "/dashboard";
    return pathname.startsWith(to);
  };

  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2 px-4 safe-bottom">
      {/* FAB Menu */}
      {isFabMenuOpen && (
        <div
          className="absolute bottom-[calc(100%_+_1rem)] left-1/2 w-64 -translate-x-1/2 space-y-2 rounded-xl border border-divider bg-background/50 p-3 shadow-lg backdrop-blur-md animate-in fade-in-0 slide-in-from-bottom-4"
          onClick={() => setIsFabMenuOpen(false)}
        >
          {fabNavItems.map((item) => (
            <FabNavItem key={item.to} {...item} onClick={() => setIsFabMenuOpen(false)} />
          ))}
        </div>
      )}

      {/* Main Nav Bar */}
      <div className="relative z-10 h-16">
        {/* FAB Button */}
        <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
          <button
            onClick={() => setIsFabMenuOpen(!isFabMenuOpen)}
            className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <div className={cn("transition-transform duration-300", isFabMenuOpen && "rotate-45")}>
              <Plus className="h-6 w-6" />
            </div>
          </button>
        </div>

        {/* Nav Background */}
        <div className="absolute inset-x-0 bottom-0 h-full rounded-2xl border border-divider bg-background/90 backdrop-blur-sm"></div>

        {/* Nav Items */}
        <div className="relative z-10 flex h-full items-center justify-between px-6">
          <div className="flex w-full justify-between">
             <div className="flex items-center gap-8">
              {leftItems.map((item) => (
                <NavItem key={item.to} {...item} isActive={isNavItemActive(item.to)} />
              ))}
            </div>
            <div className="flex items-center gap-8">
              {rightItems.map((item) => (
                <NavItem key={item.to} {...item} isActive={isNavItemActive(item.to)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
