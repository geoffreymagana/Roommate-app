"use client"
import { useState } from 'react';
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Users,
  Crown,
  MoreVertical,
} from "lucide-react";
import { InviteDialog } from '@/components/settings/InviteDialog';

const initialMembers = [
  { name: "You", initials: "ME", role: "Organizer", isYou: true, avatar: "https://picsum.photos/seed/p-1/200" },
  { name: "Mike", initials: "MK", role: null, avatar: "https://picsum.photos/seed/p-2/200" },
  { name: "Sarah", initials: "SR", role: "Treasurer", avatar: "https://picsum.photos/seed/p-3/200" },
  { name: "Alex", initials: "AX", role: null, avatar: "https://picsum.photos/seed/p-4/200" },
];

const MembersPage = () => {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  
  return (
    <>
    <MobileLayout>
      <PageHeader
        title="Members"
        subtitle="Manage your house members"
        action={
          <Button size="sm" className="gap-1.5" onClick={() => setIsInviteOpen(true)}>
            <Users className="h-4 w-4" />
            Invite
          </Button>
        }
      />

      <div className="px-5">
        <Card className="border border-divider shadow-subtle">
            <CardContent className="p-0">
            {initialMembers.map((member, index) => (
                <div key={member.name}>
                <div className="flex items-center gap-3 px-4 py-3">
                    <Avatar className="h-10 w-10 border border-divider">
                      <AvatarImage src={member.avatar} data-ai-hint="person portrait" />
                      <AvatarFallback className="bg-secondary text-xs font-medium">
                          {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{member.name}</p>
                      {member.role && (
                        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                          <Crown className="h-3 w-3" />
                          <span>{member.role}</span>
                        </div>
                      )}
                    </div>
                    {!member.isYou && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    )}
                </div>
                {index < initialMembers.length - 1 && <Separator className="bg-divider" />}
                </div>
            ))}
            </CardContent>
        </Card>
      </div>
    </MobileLayout>
    <InviteDialog open={isInviteOpen} onOpenChange={setIsInviteOpen} />
    </>
  );
};

export default MembersPage;
