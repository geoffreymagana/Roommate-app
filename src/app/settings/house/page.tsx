"use client"
import { useState } from 'react';
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, Edit, CheckCircle } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

const HouseProfile = () => {
  const [houseName, setHouseName] = useState("Kilimani Apt B");
  const [currency, setCurrency] = useState("KES");
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      icon: CheckCircle,
      title: "House Profile Saved",
      description: "Your house settings have been updated.",
    });
  };

  return (
    <MobileLayout>
      <PageHeader title="House Profile" subtitle="Manage your house settings" />
      <div className="px-5 space-y-6">
        <Card className="border border-divider shadow-subtle">
            <CardContent className="p-4">
                <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-foreground">
                    <Home className="h-8 w-8 text-primary-foreground" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">{houseName}</h3>
                    <p className="text-sm text-text-secondary">4 members · Since Nov 2024</p>
                </div>
                </div>
            </CardContent>
        </Card>
        
        <Card className="border border-divider shadow-subtle">
            <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="house-name">House Name</Label>
                    <Input id="house-name" value={houseName} onChange={e => setHouseName(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                     <Select value={currency} onValueChange={setCurrency}>
                        <SelectTrigger id="currency">
                            <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="KES">KES - Kenyan Shilling</SelectItem>
                            <SelectItem value="USD">USD - US Dollar</SelectItem>
                            <SelectItem value="EUR">EUR - Euro</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>

        <Button className="w-full" onClick={handleSave}>
            <Edit className="mr-2 h-4 w-4" />
            Save Changes
        </Button>
      </div>
    </MobileLayout>
  );
};

export default HouseProfile;
