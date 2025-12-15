"use client"
import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, RotateCcw, Calendar, Users, Utensils, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Chore {
  id: string;
  title: string;
  assignedTo: string | "rotation";
  currentAssignee?: string;
  initials: string;
  frequency: string;
  isYours: boolean;
  completed: boolean;
  linkedTo?: "meal" | "expense";
}

const initialChores: Chore[] = [
  { id: "1", title: "Take out trash", assignedTo: "You", initials: "ME", frequency: "Daily", isYours: true, completed: false },
  { id: "2", title: "Clean kitchen", assignedTo: "rotation", currentAssignee: "Mike", initials: "MK", frequency: "Weekly", isYours: false, completed: false, linkedTo: "meal" },
  { id: "3", title: "Vacuum living room", assignedTo: "Sarah", initials: "SR", frequency: "Weekly", isYours: false, completed: true },
  { id: "4", title: "Clean bathroom", assignedTo: "You", initials: "ME", frequency: "Weekly", isYours: true, completed: false },
  { id: "5", title: "Water plants", assignedTo: "Alex", initials: "AX", frequency: "Bi-weekly", isYours: false, completed: true },
  { id: "6", title: "Buy cleaning supplies", assignedTo: "rotation", currentAssignee: "You", initials: "ME", frequency: "Monthly", isYours: true, completed: false, linkedTo: "expense" },
];

const Chores = () => {
  const [chores, setChores] = useState(initialChores);

  const toggleChore = (id: string) => {
    setChores((prev) =>
      prev.map((chore) =>
        chore.id === id ? { ...chore, completed: !chore.completed } : chore
      )
    );
  };

  const yourChores = chores.filter((c) => c.isYours);
  const othersChores = chores.filter((c) => !c.isYours);

  return (
    <MobileLayout>
      <PageHeader
        title="Chores"
        subtitle="Keep the house tidy"
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        }
      />

      <div className="space-y-6 px-5">
        {/* Your Chores */}
        <section>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
            Your Tasks Today
          </h3>
          <div className="space-y-2">
            {yourChores.map((chore) => (
              <Card
                key={chore.id}
                className={`border border-divider shadow-subtle transition-all ${
                  chore.completed ? "opacity-60" : ""
                }`}
              >
                <CardContent className="flex items-center gap-3 p-4">
                  <Checkbox
                    checked={chore.completed}
                    onCheckedChange={() => toggleChore(chore.id)}
                    className="h-5 w-5"
                  />
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${
                        chore.completed ? "text-text-tertiary line-through" : "text-foreground"
                      }`}
                    >
                      {chore.title}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-text-tertiary">
                      <div className="flex items-center gap-1.5">
                        <RotateCcw className="h-3 w-3" />
                        <span>{chore.frequency}</span>
                      </div>
                      {chore.assignedTo === 'rotation' && (
                        <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>Rotation</span>
                        </div>
                      )}
                    </div>
                  </div>
                   {chore.linkedTo && (
                    <Badge variant="outline" className="gap-1.5 border-divider text-text-secondary">
                      {chore.linkedTo === 'meal' ? <Utensils className="h-3 w-3" /> : <CreditCard className="h-3 w-3" />}
                      <span>{chore.linkedTo === 'meal' ? 'Meal' : 'Expense'}</span>
                    </Badge>
                   )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Others' Chores */}
        <section>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
            Roommates' Tasks
          </h3>
          <div className="space-y-2">
            {othersChores.map((chore) => (
              <Card
                key={chore.id}
                className={`border border-divider shadow-subtle ${
                  chore.completed ? "opacity-60" : ""
                }`}
              >
                <CardContent className="flex items-center gap-3 p-4">
                  <Avatar className="h-8 w-8 border border-divider">
                    <AvatarFallback className="bg-secondary text-[10px] font-medium">
                      {chore.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${
                        chore.completed ? "text-text-tertiary line-through" : "text-foreground"
                      }`}
                    >
                      {chore.title}
                    </p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-text-tertiary">
                      <span>{chore.assignedTo === 'rotation' ? chore.currentAssignee : chore.assignedTo}</span>
                      <span>·</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{chore.frequency}</span>
                      </div>
                       {chore.assignedTo === 'rotation' && (
                        <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>Rotation</span>
                        </div>
                      )}
                    </div>
                  </div>
                  {chore.completed && (
                    <span className="text-xs font-medium text-success">Done</span>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </MobileLayout>
  );
};

export default Chores;
