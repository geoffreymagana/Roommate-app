
"use client";
import * as React from "react";
import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, Plus, Send, Mic, Trash2, CheckCircle, Square, AudioLines as AudioLinesIcon, PlusIcon, StickyNote, PaperclipIcon, SparklesIcon, ShoppingBagIcon, WandIcon, MousePointerIcon, MoreHorizontalIcon, ShareIcon, BookOpenIcon, GlobeIcon, PenToolIcon, ArrowUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { LiveWaveform } from "@/components/ui/live-waveform";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { InputGroupTextarea } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


interface Note {
  id: string;
  author: string;
  initials: string;
  message?: string;
  audioUrl?: string;
  audioData?: number[];
  timestamp: string;
}

const initialNotes: Note[] = [
  {
    id: "1",
    author: "Sarah",
    initials: "SR",
    message: "Hey, guys I'll be late today.",
    timestamp: "2h ago",
  },
  {
    id: "2",
    author: "Mike",
    initials: "MK",
    audioUrl: "has_audio",
    audioData: Array.from({ length: 100 }, () => 0.2 + Math.random() * 0.8),
    timestamp: "8h ago",
  },
  {
    id: "3",
    author: "You",
    initials: "ME",
    message: "I've paid the electricity bill.",
    timestamp: "1d ago",
  },
];

const AudioPlayer = ({ audioData, onPlaybackEnd }: { audioData?: number[], onPlaybackEnd?: () => void }) => {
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
                        onPlaybackEnd?.();
                        return 0;
                    }
                    return prev + 1;
                });
            }, 50);
        }
        return () => clearInterval(interval);
    }, [isPlaying, duration, onPlaybackEnd]);

    const togglePlay = (e: React.MouseEvent) => {
        e.stopPropagation();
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

    return (
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5 w-full">
            <Button onClick={togglePlay} variant="ghost" size="icon" className="h-7 w-7 shrink-0">
                {isPlaying ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-primary"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-primary"><path d="M8 5v14l11-7z"></path></svg>
                )}
            </Button>
            <LiveWaveform 
                mode="static"
                data={data}
                active={isPlaying}
                height={28}
                barWidth={3}
                barGap={2}
            />
        </div>
    );
};

export function NotesFeed() {
  const [notes, setNotes] = useState(initialNotes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [audioData, setAudioData] = useState<number[] | null>(null);
  const { toast } = useToast();
  const [voiceEnabled, setVoiceEnabled] = React.useState(false)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSendNote = () => {
    if (!noteContent.trim() && !audioData) {
      toast({
        variant: "destructive",
        title: "Empty Note",
        description: "Please write a message or record a voice note.",
      });
      return;
    }
    
    const newNote: Note = {
      id: Date.now().toString(),
      author: "You",
      initials: "ME",
      timestamp: "Just now",
    };

    if (noteContent.trim()) {
      newNote.message = noteContent.trim();
    } else if (audioData) {
      newNote.audioUrl = "has_audio"; // Mock value
      newNote.audioData = audioData;
    }
    
    setNotes([newNote, ...notes]);
    setIsDialogOpen(false);
    setNoteContent("");
    setAudioData(null);
    setVoiceEnabled(false);
    setIsRecording(false);
    toast({
      icon: Send,
      title: "Note Sent!",
    });
  };
  
  useEffect(() => {
    if (voiceEnabled && !audioData) {
      setIsRecording(true);
    } else {
      setIsRecording(false);
    }
  }, [voiceEnabled, audioData]);


  const onRecordingComplete = (blob: Blob, data: number[]) => {
      setAudioData(data);
      setIsRecording(false);
      toast({ description: "Recording finished.", icon: CheckCircle });
  }

  const deleteRecording = () => {
    setAudioData(null);
    setVoiceEnabled(false);
    toast({ description: "Recording deleted.", icon: Trash2 });
  }

  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);

  const noteIcons = {
    message: StickyNote,
    audio: AudioLinesIcon,
  }

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Card className="border border-divider shadow-subtle">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-2">
            <Link href="/notifications" className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4 text-text-secondary" />
                <CardTitle className="text-sm font-medium text-foreground">
                    Notes from Roommates
                </CardTitle>
            </Link>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsDialogOpen(true)}>
            <Plus className="h-4 w-4 text-text-secondary" />
          </Button>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3">
            {notes.slice(0, 2).map((note) => {
               const Icon = note.audioUrl ? noteIcons.audio : noteIcons.message;
               return (
                  <div
                    key={note.id}
                    className="flex items-start gap-3 rounded-lg bg-secondary/50 p-3"
                  >
                    <div className="relative shrink-0">
                        <Avatar className="h-8 w-8 border border-divider">
                          <AvatarFallback className="bg-background text-[10px] font-medium">
                            {note.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary/50">
                            <Icon className="h-3 w-3 text-text-secondary" />
                        </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between">
                        <p className="text-sm font-medium text-foreground">
                          {note.author}
                        </p>
                        <p className="text-xs text-text-tertiary">
                          {note.timestamp}
                        </p>
                      </div>
                      {note.message && (
                         <div className="flex items-start gap-2 text-sm text-text-secondary">
                            <span>{note.message}</span>
                         </div>
                      )}
                      {note.audioUrl && (
                         <div className="flex items-start gap-2 mt-2">
                            <AudioPlayer audioData={note.audioData} />
                         </div>
                      )}
                    </div>
                  </div>
               )
            })}
             <Link href="/notifications" className="block pt-2">
                <Button variant="link" size="sm" className="w-full text-xs">View all notes</Button>
             </Link>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Leave a Note</DialogTitle>
          </DialogHeader>

          {voiceEnabled ? (
            <div className="rounded-lg border p-3">
              {audioData ? (
                <LiveWaveform mode="static" data={audioData} active={false} height={60} />
              ) : (
                <LiveWaveform active={isRecording} onRecordingComplete={onRecordingComplete} height={60} />
              )}
            </div>
          ) : (
            <InputGroupTextarea
              placeholder="Send a message..."
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              rows={5}
              className="border-dotted"
            />
          )}

          <DialogFooter className="flex-row items-center justify-between">
            <TooltipProvider>
              <div className="flex items-center gap-1">
                <DropdownMenu>
                  <Tooltip>
                    <DropdownMenuTrigger asChild>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <PlusIcon />
                        </Button>
                      </TooltipTrigger>
                    </DropdownMenuTrigger>
                    <TooltipContent>
                      Add files and more <Kbd>/</Kbd>
                    </TooltipContent>
                  </Tooltip>
                  <DropdownMenuContent
                    className="w-56"
                    onCloseAutoFocus={(e) => e.preventDefault()}
                  >
                    <DropdownMenuItem>
                      <PaperclipIcon />
                      Add photos & files
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <SparklesIcon />
                      Deep research
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={voiceEnabled ? 'secondary' : 'ghost'}
                      size="icon"
                      onClick={() => setVoiceEnabled(!voiceEnabled)}
                      aria-pressed={voiceEnabled}
                       className="h-8 w-8"
                    >
                      <AudioLinesIcon />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Voice Mode</TooltipContent>
                </Tooltip>

                {audioData && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={deleteRecording} className="h-8 w-8">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Delete recording</TooltipContent>
                  </Tooltip>
                )}
              </div>
            </TooltipProvider>
            <Button onClick={handleSendNote} className="gap-2">
              <ArrowUpIcon />
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

    