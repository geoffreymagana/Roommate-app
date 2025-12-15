"use client";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ThumbsUp, ThumbsDown, CheckCircle2 } from "lucide-react";

interface Rule {
  id: string;
  title: string;
  description: string;
  status: "active" | "voting";
  votes?: { up: number; down: number };
  proposedBy?: string;
}

const rules: Rule[] = [
  {
    id: "1",
    title: "Quiet Hours",
    description: "Keep noise down between 10 PM and 7 AM on weekdays",
    status: "active",
  },
  {
    id: "2",
    title: "Guest Policy",
    description: "Notify roommates at least 24 hours before overnight guests",
    status: "active",
  },
  {
    id: "3",
    title: "Kitchen Cleanup",
    description: "Clean dishes within 2 hours of use",
    status: "active",
  },
  {
    id: "4",
    title: "Shared Groceries",
    description: "Common items (milk, bread, eggs) are shared and split equally",
    status: "voting",
    votes: { up: 2, down: 1 },
    proposedBy: "Mike",
  },
  {
    id: "5",
    title: "AC Temperature",
    description: "Keep AC at 24°C or above during summer",
    status: "voting",
    votes: { up: 1, down: 2 },
    proposedBy: "Sarah",
  },
];

const Rules = () => {
  const activeRules = rules.filter((r) => r.status === "active");
  const votingRules = rules.filter((r) => r.status === "voting");

  return (
    <MobileLayout>
      <PageHeader
        title="House Rules"
        subtitle="Agreed expectations"
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            Propose
          </Button>
        }
      />

      <div className="space-y-6 px-5">
        {/* Voting Section */}
        {votingRules.length > 0 && (
          <section>
            <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
              Awaiting Vote
            </h3>
            <div className="space-y-3">
              {votingRules.map((rule) => (
                <Card key={rule.id} className="border border-divider shadow-subtle">
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-foreground">{rule.title}</h4>
                        <p className="mt-1 text-xs text-text-tertiary">
                          Proposed by {rule.proposedBy}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-[10px] border-divider">
                        Voting
                      </Badge>
                    </div>
                    <p className="mb-4 text-sm text-text-secondary">{rule.description}</p>
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" className="flex-1 gap-2 border-divider">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{rule.votes?.up}</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 gap-2 border-divider">
                        <ThumbsDown className="h-4 w-4" />
                        <span>{rule.votes?.down}</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Active Rules */}
        <section>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
            Active Rules
          </h3>
          <div className="space-y-3">
            {activeRules.map((rule) => (
              <Card key={rule.id} className="border border-divider shadow-subtle">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-success-muted">
                      <CheckCircle2 className="h-3 w-3 text-success" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground">{rule.title}</h4>
                      <p className="mt-1 text-sm text-text-secondary">{rule.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </MobileLayout>
  );
};

export default Rules;
