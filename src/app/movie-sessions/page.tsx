"use client"
import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Film, Calendar, Users, Ticket, Utensils, Car } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MovieSession {
  id: string;
  title: string;
  platform: string;
  date: string;
  time: string;
  attendees: { name: string, initials: string }[];
  costs: {
      tickets: number;
      snacks: number;
      transport: number;
  }
}

const initialSessions: MovieSession[] = [
  { 
    id: "1", 
    title: "Dune: Part Two", 
    platform: "Cinema", 
    date: "Dec 15, 2024", 
    time: "7:00 PM",
    attendees: [
        { name: "You", initials: "ME" },
        { name: "Mike", initials: "MK" },
        { name: "Sarah", initials: "SR" },
    ],
    costs: { tickets: 3000, snacks: 1500, transport: 500 }
  },
  { 
    id: "2", 
    title: "The Matrix", 
    platform: "Netflix", 
    date: "Dec 22, 2024", 
    time: "9:00 PM",
    attendees: [
        { name: "You", initials: "ME" },
        { name: "Mike", initials: "MK" },
        { name: "Sarah", initials: "SR" },
        { name: "Alex", initials: "AX" },
    ],
    costs: { tickets: 0, snacks: 800, transport: 0 }
  },
];

const MovieSessions = () => {
  const [sessions, setSessions] = useState(initialSessions);

  return (
    <MobileLayout>
      <PageHeader
        title="Movie Sessions"
        subtitle="Plan shared leisure time"
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            Add Session
          </Button>
        }
      />
      <div className="space-y-4 px-5">
        {sessions.map((session) => (
          <Card key={session.id} className="border border-divider shadow-subtle">
            <CardHeader>
                <CardTitle className="flex items-start justify-between">
                    <span className="text-base font-semibold">{session.title}</span>
                    <Badge variant="outline" className="text-xs border-divider">{session.platform}</Badge>
                </CardTitle>
                <div className="flex items-center gap-4 text-xs text-text-secondary pt-1">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" />
                        <span>{session.date} at {session.time}</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="mb-3 flex items-center">
                    <Users className="h-3.5 w-3.5 text-text-secondary mr-2" />
                    <h4 className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                        Attendees
                    </h4>
                </div>
                <div className="flex items-center gap-2">
                    {session.attendees.map(p => (
                        <Avatar key={p.initials} className="h-8 w-8 border-2 border-background">
                            <AvatarFallback className="text-[10px] font-medium bg-secondary">{p.initials}</AvatarFallback>
                        </Avatar>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-3 border-t pt-4">
                 <h4 className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Costs
                </h4>
                <div className="grid grid-cols-3 gap-4 w-full text-center">
                    <div>
                        <Ticket className="h-5 w-5 mx-auto text-text-tertiary mb-1" />
                        <p className="text-sm font-semibold">{(session.costs.tickets).toLocaleString()} KES</p>
                        <p className="text-[10px] text-text-tertiary">Tickets</p>
                    </div>
                    <div>
                        <Utensils className="h-5 w-5 mx-auto text-text-tertiary mb-1" />
                        <p className="text-sm font-semibold">{(session.costs.snacks).toLocaleString()} KES</p>
                        <p className="text-[10px] text-text-tertiary">Snacks</p>
                    </div>
                    <div>
                        <Car className="h-5 w-5 mx-auto text-text-tertiary mb-1" />
                        <p className="text-sm font-semibold">{(session.costs.transport).toLocaleString()} KES</p>
                        <p className="text-[10px] text-text-tertiary">Transport</p>
                    </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2 border-divider">Link to Expenses or Cookie Jar</Button>
            </CardFooter>
          </Card>
        ))}
         {sessions.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
                <Film className="mx-auto h-12 w-12 mb-3" />
                <p className="text-sm">No movie sessions planned</p>
                <p className="text-xs mt-1">Add a session to get started</p>
            </div>
         )}
      </div>
    </MobileLayout>
  );
};

export default MovieSessions;
