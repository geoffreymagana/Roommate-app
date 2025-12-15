
"use client"
import { useState, useEffect, useMemo } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, FileText, Receipt, CheckSquare, ThumbsUp, StickyNote, AudioLines } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiveWaveform } from "@/components/ui/live-waveform";

interface Notification {
  id: string;
  type: "bill" | "expense" | "chore" | "rule" | "note";
  text?: string;
  audioUrl?: string;
  audioData?: number[];
  actor: string;
  initials: string;
  timestamp: string;
  isRead: boolean;
}

const initialNotifications: Notification[] = [
  { id: "1", type: "rule", text: "proposed a new rule: Shared Groceries", actor: "Mike", initials: "MK", timestamp: "2h ago", isRead: false },
  { id: "2", type: "expense", text: "added a new expense: Electricity Bill", actor: "You", initials: "ME", timestamp: "1d ago", isRead: false },
  { id: "3", type: "chore", text: "marked as done: Clean kitchen", actor: "Sarah", initials: "SR", timestamp: "2d ago", isRead: true },
  { id: "4", type: "bill", text: "Rent is due in 3 days", actor: "System", initials: "SYS", timestamp: "3d ago", isRead: true },
  { id: "5", type: "note", text: "Hey, guys I'll be late today.", actor: "Sarah", initials: "SR", timestamp: "5h ago", isRead: false },
  { id: "6", type: "note", audioUrl: "/mock-audio.mp3", actor: "Mike", initials: "MK", timestamp: "8h ago", isRead: true },
];

const typeIcons = {
    bill: Receipt,
    expense: Receipt,
    chore: CheckSquare,
    rule: ThumbsUp,
    note: StickyNote,
    audioNote: AudioLines,
}

const AudioPlayer = ({ audioData }: { audioData?: number[] }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackTime, setPlaybackTime] = useState(0);

    const data = useMemo(() => {
        if (audioData) return audioData;
        let x = Math.sin(1) * 10000;
        return Array.from({ length: 100 }, () => {
            x = Math.sin(x) * 10000;
            return 0.2 + (x - Math.floor(x)) * 0.8;
        });
    }, [audioData]);

    const duration = data.length;

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying) {
            interval = setInterval(() => {
                setPlaybackTime((prev) => {
                    if (prev >= duration) {
                        setIsPlaying(false);
                        return 0;
                    }
                    return prev + 1;
                });
            }, 50); // Match update rate
        }
        return () => clearInterval(interval);
    }, [isPlaying, duration]);

    const togglePlay = () => {
        if (isPlaying && playbackTime >= duration - 1) {
            setPlaybackTime(0);
            setIsPlaying(true);
        } else {
            setIsPlaying(!isPlaying);
        }
    };
    
    const handleSeek = (time: number) => {
        setPlaybackTime(time);
    };

    const displayTime = (time: number) => {
        const totalSeconds = Math.floor((time * 50) / 1000);
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(1,'0');
        const seconds = (totalSeconds % 60).toString().padStart(2,'0');
        return `${minutes}:${seconds}`;
    }

    return (
        <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 w-full">
            <Button onClick={togglePlay} variant="ghost" size="icon" className="h-7 w-7 shrink-0">
                {isPlaying ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-primary"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-primary"><path d="M8 5v14l11-7z"></path></svg>
                )}
            </Button>
             <LiveWaveform 
                mode="static"
                active={false} 
                data={data}
                height={28}
                barWidth={2}
                barGap={2}
             />
            <span className="text-xs text-text-tertiary">{displayTime(duration)}</span>
        </div>
    );
};


const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({...n, isRead: true})));
  }

  return (
    <MobileLayout>
      <PageHeader
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
        action={
            unreadCount > 0 ? (
                <Button variant="outline" size="sm" className="text-xs border-divider" onClick={markAllAsRead}>
                    Mark all as read
                </Button>
            ) : null
        }
      />
      <div className="space-y-2 px-5">
        {notifications.map((notification) => {
          const Icon = notification.audioUrl ? typeIcons.audioNote : typeIcons[notification.type];
          return (
            <Card key={notification.id} className={`border border-divider shadow-subtle transition-colors ${notification.isRead ? 'bg-background' : 'bg-secondary/50'}`}>
              <CardContent className="flex items-start gap-3 p-4">
                <div className="relative">
                    <Avatar className="h-9 w-9 border border-divider">
                        <AvatarFallback className="bg-secondary text-xs font-medium">
                            {notification.initials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-background">
                        <Icon className="h-3 w-3 text-text-secondary" />
                    </div>
                </div>
                <div className="flex-1 pt-0.5">
                  {notification.text && (
                    <p className="text-sm text-text-secondary">
                      <span className="font-semibold text-foreground">{notification.actor}</span> {notification.text}
                    </p>
                  )}
                  {notification.audioUrl && (
                     <div className="mb-2">
                      <p className="text-sm text-text-secondary mb-2">
                        <span className="font-semibold text-foreground">{notification.actor}</span> sent a voice note
                      </p>
                      <AudioPlayer audioData={notification.audioData} />
                    </div>
                  )}
                  <p className="mt-1 text-xs text-text-tertiary">{notification.timestamp}</p>
                </div>
                {!notification.isRead && (
                    <div className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0"></div>
                )}
              </CardContent>
            </Card>
          )
        })}

        {notifications.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
                <Bell className="mx-auto h-12 w-12 mb-3" />
                <p className="text-sm">No notifications yet</p>
                <p className="text-xs mt-1">Important updates will appear here.</p>
            </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default Notifications;
