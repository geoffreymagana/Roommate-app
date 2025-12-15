import { Card, CardContent } from "@/components/ui/card";
import { Calendar, DollarSign, CheckCircle2 } from "lucide-react";

interface TodayItem {
  type: "bill" | "chore";
  title: string;
  subtitle?: string;
}

const todayItems: TodayItem[] = [
  { type: "bill", title: "Rent due in 3 days", subtitle: "KES 15,000" },
  { type: "chore", title: "Take out trash", subtitle: "Your turn" },
  { type: "chore", title: "Clean kitchen", subtitle: "Assigned to Mike" },
];

export function TodayCard() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <Card className="border-0 bg-foreground shadow-card">
      <CardContent className="p-5">
        <div className="mb-4 flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary-foreground/60" />
          <span className="text-xs font-medium uppercase tracking-wider text-primary-foreground/60">
            {today}
          </span>
        </div>

        <h2 className="mb-4 text-lg font-semibold text-primary-foreground">Today</h2>

        <div className="space-y-3">
          {todayItems.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-lg bg-primary-foreground/10 px-3 py-2.5"
            >
              {item.type === "bill" ? (
                <DollarSign className="mt-0.5 h-4 w-4 text-primary-foreground/70" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary-foreground/70" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium text-primary-foreground">{item.title}</p>
                {item.subtitle && (
                  <p className="text-xs text-primary-foreground/60">{item.subtitle}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}