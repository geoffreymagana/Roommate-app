"use client";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Home,
  Users,
  Download,
  Settings,
  Moon,
  ChevronRight,
  LogOut,
  Crown,
} from "lucide-react";

const members = [
  { name: "You", initials: "ME", role: "Organizer" },
  { name: "Mike", initials: "MK", role: null },
  { name: "Sarah", initials: "SR", role: "Treasurer" },
  { name: "Alex", initials: "AX", role: null },
];

const menuItems = [
  { icon: Home, label: "House Settings", chevron: true },
  { icon: Download, label: "Export Data (CSV)", chevron: true },
  { icon: Moon, label: "Dark Mode", chevron: false, toggle: true },
  { icon: Settings, label: "App Preferences", chevron: true },
];

const More = () => {
  return (
    <MobileLayout>
      <PageHeader title="More" subtitle="Settings & info" />

      <div className="space-y-6 px-5">
        {/* House Info */}
        <Card className="border border-divider shadow-subtle">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-foreground">
                <Home className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Kilimani Apt B</h3>
                <p className="text-sm text-text-secondary">4 members · Since Nov 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Members
            </h3>
            <button className="flex items-center gap-1 text-xs font-medium text-foreground">
              <Users className="h-3.5 w-3.5" />
              Invite
            </button>
          </div>
          <Card className="border border-divider shadow-subtle">
            <CardContent className="p-0">
              {members.map((member, index) => (
                <div key={member.name}>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <Avatar className="h-9 w-9 border border-divider">
                      <AvatarFallback className="bg-secondary text-xs font-medium">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{member.name}</p>
                    </div>
                    {member.role && (
                      <div className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1">
                        <Crown className="h-3 w-3 text-text-secondary" />
                        <span className="text-[10px] font-medium text-text-secondary">
                          {member.role}
                        </span>
                      </div>
                    )}
                  </div>
                  {index < members.length - 1 && <Separator className="bg-divider" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Settings Menu */}
        <section>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
            Settings
          </h3>
          <Card className="border border-divider shadow-subtle">
            <CardContent className="p-0">
              {menuItems.map((item, index) => (
                <div key={item.label}>
                  <button className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-secondary/50">
                    <item.icon className="h-5 w-5 text-text-secondary" />
                    <span className="flex-1 text-sm font-medium text-foreground">{item.label}</span>
                    {item.chevron && <ChevronRight className="h-4 w-4 text-text-tertiary" />}
                  </button>
                  {index < menuItems.length - 1 && <Separator className="bg-divider" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Leave House */}
        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-divider py-3 text-sm font-medium text-destructive transition-colors hover:bg-secondary/50">
          <LogOut className="h-4 w-4" />
          Leave House
        </button>
      </div>
    </MobileLayout>
  );
};

export default More;