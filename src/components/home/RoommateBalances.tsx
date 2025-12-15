import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

interface Roommate {
  name: string;
  initials: string;
  balance: number;
}

const roommates: Roommate[] = [
  { name: "You", initials: "ME", balance: 2500 },
  { name: "Mike", initials: "MK", balance: -1200 },
  { name: "Sarah", initials: "SR", balance: -800 },
  { name: "Alex", initials: "AX", balance: -500 },
];

export function RoommateBalances() {
  return (
    <Card className="border border-divider shadow-subtle">
      <CardContent className="p-4">
        <h3 className="mb-4 text-sm font-medium text-foreground">Balances</h3>
        <div className="space-y-3">
          {roommates.map((roommate) => (
            <div key={roommate.name} className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border border-divider">
                <AvatarFallback className="bg-secondary text-xs font-medium text-secondary-foreground">
                  {roommate.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{roommate.name}</p>
              </div>
              <div className="flex items-center gap-1">
                {roommate.balance > 0 ? (
                  <ArrowUpRight className="h-3.5 w-3.5 text-success" />
                ) : roommate.balance < 0 ? (
                  <ArrowDownLeft className="h-3.5 w-3.5 text-warning" />
                ) : null}
                <span
                  className={`text-sm font-medium ${
                    roommate.balance > 0
                      ? "text-success"
                      : roommate.balance < 0
                      ? "text-warning"
                      : "text-text-secondary"
                  }`}
                >
                  {roommate.balance > 0 ? "+" : ""}
                  {roommate.balance.toLocaleString()} KES
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}