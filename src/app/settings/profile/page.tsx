
"use client"
import { useState, useRef, ChangeEvent } from 'react';
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Save, CheckCircle, Crown } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

const UserProfile = () => {
  const [name, setName] = useState("Your Name");
  const [email, setEmail] = useState("you@example.com");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    toast({
      icon: CheckCircle,
      title: "Profile Saved",
      description: "Your profile has been updated.",
    });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>, setter: (url: string | null) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      setter(URL.createObjectURL(file));
    }
  };

  return (
    <MobileLayout>
      <PageHeader title="Your Profile" subtitle="View and edit your details" />
      <div className="px-5 space-y-6">
        <Card className="border border-divider shadow-subtle overflow-visible">
            <div className="relative">
              <div 
                className="h-24 bg-secondary bg-cover bg-center rounded-t-lg"
                style={{ backgroundImage: `url(${bannerPreview || 'https://picsum.photos/seed/banner/600/150'})` }}
                data-ai-hint="abstract pattern"
              >
              </div>
               <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute bottom-2 right-2 h-7 w-7 rounded-full border-2 border-background"
                  onClick={() => bannerInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4" />
                  <span className="sr-only">Change banner image</span>
                </Button>
                <input 
                  type="file" 
                  ref={bannerInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, setBannerPreview)}
                />
            </div>
            
            <div className="relative px-4 -mt-12">
                <div className="flex items-end gap-4">
                    <div className="relative">
                        <Avatar className="h-24 w-24 border-4 border-background rounded-full">
                            <AvatarImage src={avatarPreview || "https://picsum.photos/seed/p-1/200"} data-ai-hint="person portrait" />
                            <AvatarFallback className="bg-foreground text-3xl font-medium text-primary-foreground">
                                ME
                            </AvatarFallback>
                        </Avatar>
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className="absolute bottom-1 right-1 h-7 w-7 rounded-full border-2 border-background"
                          onClick={() => avatarInputRef.current?.click()}
                        >
                            <Camera className="h-4 w-4" />
                            <span className="sr-only">Change profile picture</span>
                        </Button>
                        <input 
                          type="file" 
                          ref={avatarInputRef} 
                          className="hidden" 
                          accept="image/*"
                          onChange={(e) => handleImageChange(e, setAvatarPreview)}
                        />
                    </div>
                </div>
            </div>

            <CardContent className="p-4 pt-4">
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold">{name}</h3>
                    <div className="flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5">
                        <Crown className="h-3 w-3 text-text-secondary" />
                        <span className="text-[10px] font-medium text-text-secondary">
                          Organizer
                        </span>
                    </div>
                </div>
                <p className="text-sm text-text-secondary">{email}</p>
            </CardContent>
        </Card>
        
        <Card className="border border-divider shadow-subtle">
            <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
            </CardContent>
        </Card>

        <Button className="w-full" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
        </Button>
      </div>
    </MobileLayout>
  );
};

export default UserProfile;
