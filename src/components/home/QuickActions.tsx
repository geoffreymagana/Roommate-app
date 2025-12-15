import { Button } from "@/components/ui/button";
import { Plus, CheckSquare, ScrollText } from "lucide-react";

export function QuickActions() {
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" className="flex-1 gap-2 border-divider">
        <Plus className="h-4 w-4" />
        <span className="text-xs">Add Expense</span>
      </Button>
      <Button variant="outline" size="sm" className="flex-1 gap-2 border-divider">
        <CheckSquare className="h-4 w-4" />
        <span className="text-xs">Mark Done</span>
      </Button>
      <Button variant="outline" size="sm" className="flex-1 gap-2 border-divider">
        <ScrollText className="h-4 w-4" />
        <span className="text-xs">New Rule</span>
      </Button>
    </div>
  );
}