"use client";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  Home,
  Users,
  Download,
  Settings,
  Moon,
  ChevronRight,
  LogOut,
  BookUser,
  Palette,
  User,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";

const menuItems = [
  { icon: Home, label: "House Profile", chevron: true, href: "/settings/house" },
  { icon: Users, label: "Members", chevron: true, href: "/settings/members" },
  { icon: BookUser, label: "House Rules", chevron: true, href: "/rules" },
  { icon: Palette, label: "App Preferences", chevron: true, href: "/settings/preferences" },
  { icon: Download, label: "Export Data (CSV)", chevron: true, href: "#" },
];

const More = () => {
  return (
    <MobileLayout>
      <PageHeader title="Settings" subtitle="Manage your house and profile" />

      <div className="space-y-6 px-5">
        {/* User Profile Link */}
        <Link href="/settings/profile">
          <Card className="border border-divider shadow-subtle -mx-1">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14 border-2 border-divider">
                  <AvatarImage src="https://picsum.photos/seed/p-1/200" data-ai-hint="person portrait" />
                  <AvatarFallback className="bg-foreground text-xl font-medium text-primary-foreground">
                    ME
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg">You</h3>
                  <p className="text-sm text-text-secondary">View and edit your profile</p>
                </div>
                 <ChevronRight className="h-5 w-5 text-text-tertiary" />
              </div>
            </CardContent>
          </Card>
        </Link>
        

        {/* Settings Menu */}
        <section>
          <Card className="border border-divider shadow-subtle">
            <CardContent className="p-0">
              {menuItems.map((item, index) => (
                <div key={item.label}>
                  <Link href={item.href} className="flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-secondary/50">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                        <item.icon className="h-5 w-5 text-text-secondary" />
                    </div>
                    <span className="flex-1 text-sm font-medium text-foreground">{item.label}</span>
                    {item.chevron && <ChevronRight className="h-4 w-4 text-text-tertiary" />}
                    {item.toggle && <Switch />}
                  </Link>
                  {index < menuItems.length - 1 && <Separator className="bg-divider" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Leave House */}
        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/20">
          <LogOut className="h-4 w-4" />
          Leave House
        </button>
      </div>
    </MobileLayout>
  );
};

export default More;
