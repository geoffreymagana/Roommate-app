"use client";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Moon, Minimize2 } from "lucide-react";

const PreferencesPage = () => {
  return (
    <MobileLayout>
      <PageHeader title="App Preferences" subtitle="Customize your experience" />

      <div className="px-5">
        <Card className="border border-divider shadow-subtle">
          <CardContent className="p-0">
            <div className="flex items-center justify-between p-4">
              <Label htmlFor="dark-mode" className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-text-secondary" />
                <span className="text-sm font-medium text-foreground">Dark Mode</span>
              </Label>
              <Switch id="dark-mode" />
            </div>
            <Separator />
            <div className="flex items-center justify-between p-4">
               <Label htmlFor="reduce-motion" className="flex items-center gap-3">
                <Minimize2 className="h-5 w-5 text-text-secondary" />
                <span className="text-sm font-medium text-foreground">Reduce Motion</span>
              </Label>
              <Switch id="reduce-motion" />
            </div>
          </CardContent>
        </Card>
      </div>
    </MobileLayout>
  );
};

export default PreferencesPage;
