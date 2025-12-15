import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface Meal {
    name: string;
    preparedBy: string;
    initials: string;
}

const todaysMeals: { breakfast?: Meal, lunch?: Meal, dinner?: Meal } = {
    breakfast: { name: "Pancakes", preparedBy: "Alex", initials: "AX" },
    dinner: { name: "Leftovers", preparedBy: "Everyone", initials: "All" },
};

export function TodaysMealsCard() {
  const hasMeals = todaysMeals.breakfast || todaysMeals.lunch || todaysMeals.dinner;

  return (
    <Card className="border border-divider shadow-subtle">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-2">
          <div className="flex items-center gap-3">
            <Utensils className="h-4 w-4 text-text-secondary" />
            <CardTitle className="text-sm font-medium text-foreground">Today's Meals</CardTitle>
          </div>
          <MealDotIndicator />
        </CardHeader>
      <CardContent className="p-4 pt-0">
        {hasMeals ? (
            <div className="space-y-3">
                {todaysMeals.breakfast && <MealItem mealType="Breakfast" meal={todaysMeals.breakfast} />}
                {todaysMeals.lunch && <MealItem mealType="Lunch" meal={todaysMeals.lunch} />}
                {todaysMeals.dinner && <MealItem mealType="Dinner" meal={todaysMeals.dinner} />}
            </div>
        ) : (
            <p className="text-sm text-text-tertiary">No meals planned for today.</p>
        )}
      </CardContent>
    </Card>
  );
}


const MealItem = ({ mealType, meal }: { mealType: string, meal: Meal }) => (
    <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
      <div>
        <p className="text-sm font-medium text-foreground">{meal.name}</p>
        <p className="text-xs text-text-tertiary">{mealType}</p>
      </div>
      <div className="flex items-center gap-2">
        <p className="text-xs text-text-secondary">By {meal.preparedBy}</p>
        <Avatar className="h-6 w-6 border border-divider">
          <AvatarFallback className="bg-background text-[9px] font-medium">
            {meal.initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );

const getInitialsColor = (initials?: string) => {
    if (!initials) return 'bg-secondary';
    if (initials === 'ME') return 'bg-blue-300';
    if (initials === 'MK') return 'bg-green-300';
    if (initials === 'SR') return 'bg-yellow-300';
    if (initials === 'AX') return 'bg-purple-300';
    return 'bg-gray-300';
};
  
const MealDot = ({ meal }: { meal?: Meal }) => (
    <div className={`h-2 w-2 rounded-full ${getInitialsColor(meal?.initials)}`} />
);

const MealDotIndicator = () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger className="flex items-center gap-1.5">
          <MealDot meal={todaysMeals.breakfast} />
          <MealDot meal={todaysMeals.lunch} />
          <MealDot meal={todaysMeals.dinner} />
        </TooltipTrigger>
        <TooltipContent side="top" align="end" className="max-w-xs p-2 text-xs">
          <p className="font-semibold mb-1">Meal Cook Indicator:</p>
          <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-blue-300" /><span>You (ME)</span></div>
          <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-green-300" /><span>Mike (MK)</span></div>
          <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-yellow-300" /><span>Sarah (SR)</span></div>
          <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-purple-300" /><span>Alex (AX)</span></div>
          <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-gray-300" /><span>Everyone / Other</span></div>
          <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-secondary" /><span>Not Planned</span></div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
