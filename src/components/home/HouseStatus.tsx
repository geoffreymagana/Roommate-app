import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { CheckCircle2, Clock, Receipt, Sparkles } from "lucide-react";

export function HouseStatus() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card className="border border-divider shadow-subtle">
        <CardContent className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <Receipt className="h-4 w-4 text-text-secondary" />
            <span className="text-xs font-medium text-text-secondary">Bills</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge variant="success">
              <CheckCircle2 className="h-3 w-3" />
              Paid
            </StatusBadge>
          </div>
          <p className="mt-2 text-xs text-text-tertiary">3 of 4 bills paid</p>
        </CardContent>
      </Card>

      <Card className="border border-divider shadow-subtle">
        <CardContent className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-text-secondary" />
            <span className="text-xs font-medium text-text-secondary">Chores</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge variant="warning">
              <Clock className="h-3 w-3" />
              Pending
            </StatusBadge>
          </div>
          <p className="mt-2 text-xs text-text-tertiary">2 of 5 completed</p>
        </CardContent>
      </Card>
    </div>
  );
}