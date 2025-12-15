"use client"
import React from 'react';
import QRCode from "react-qr-code";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Share2, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InviteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteDialog({ open, onOpenChange }: InviteDialogProps) {
    const inviteLink = "https://roomease.app/join/A4B8C1";
    const { toast } = useToast();

    const copyToClipboard = () => {
        navigator.clipboard.writeText(inviteLink);
        toast({ title: "Copied to clipboard!", icon: Copy });
    }

    const shareLink = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Join my house on RoomEase',
                    text: `Use this link to join our house: ${inviteLink}`,
                    url: inviteLink,
                });
            } catch (error) {
                console.error("Failed to share:", error);
                copyToClipboard();
            }
        } else {
            copyToClipboard();
        }
    }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite a Roommate</DialogTitle>
          <DialogDescription>
            Share this link or QR code with your new roommate to have them join your house.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="link" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="link">Link</TabsTrigger>
                <TabsTrigger value="qr">QR Code</TabsTrigger>
            </TabsList>
            <TabsContent value="link" className="mt-4 space-y-4">
                <div className="flex items-center space-x-2">
                    <Input value={inviteLink} readOnly />
                    <Button size="icon" variant="outline" onClick={copyToClipboard}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
                <Button className="w-full gap-2" onClick={shareLink}>
                    <Share2 className="h-4 w-4" />
                    Share Invite
                </Button>
            </TabsContent>
            <TabsContent value="qr" className="mt-4">
                <div className="bg-white p-4 rounded-md flex items-center justify-center">
                    <QRCode value={inviteLink} size={192} />
                </div>
            </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
