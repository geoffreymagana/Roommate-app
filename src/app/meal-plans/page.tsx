
"use client";
import { useState, useMemo } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Utensils, Calendar as CalendarIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { SetMealDialog } from "@/components/meal-plans/SetMealDialog";
import { useIsClient } from "@/hooks/use-is-client";
import { Calendar } from "@/components/ui/calendar";
import { addDays, startOfWeek, format } from "date-fns";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"


export interface Meal {
  name: string;
  preparedBy: string;
  initials: string;
  ingredients: string[];
}

export interface DailyPlan {
  date: string; // YYYY-MM-DD
  breakfast?: Meal;
  lunch?: Meal;
  dinner?: Meal;
}

const members = [
  { name: "You", initials: "ME" },
  { name: "Mike", initials: "MK" },
  { name: "Sarah", initials: "SR" },
  { name: "Alex", initials: "AX" },
  { name: "Everyone", initials: "All" },
];

const getInitialsColor = (initials?: string) => {
  if (!initials) return 'bg-secondary';
  if (initials === 'ME') return 'bg-blue-300';
  if (initials === 'MK') return 'bg-green-300';
  if (initials === 'SR') return 'bg-yellow-300';
  if (initials === 'AX') return 'bg-purple-300';
  return 'bg-gray-300';
};

const MealDot = ({ meal }: { meal?: Meal }) => {
  return <div className={`h-2 w-2 rounded-full ${getInitialsColor(meal?.initials)}`} />;
};


const MealPlans = () => {
  const [mealPlans, setMealPlans] = useLocalStorage<Record<string, Partial<DailyPlan>>>("mealPlans", {});
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isSetMealOpen, setIsSetMealOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const isClient = useIsClient();

  const weekToShow = useMemo(() => {
    const start = startOfWeek(selectedDate || new Date(), { weekStartsOn: 1 }); // weekStartsOn: 1 for Monday
    return Array.from({ length: 7 }).map((_, i) => addDays(start, i));
  }, [selectedDate]);

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setIsSetMealOpen(true);
    }
  }

  const handleSetMeal = (date: Date, mealType: 'breakfast' | 'lunch' | 'dinner', meal: Meal | null) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    
    setMealPlans(currentPlans => {
      const newPlans = { ...currentPlans };
      const dayPlan = newPlans[dateKey] || { date: dateKey };
      
      if (meal) {
        dayPlan[mealType] = meal;
      } else {
        delete dayPlan[mealType];
      }

      if (!dayPlan.breakfast && !dayPlan.lunch && !dayPlan.dinner) {
        delete newPlans[dateKey];
      } else {
        newPlans[dateKey] = dayPlan;
      }
      
      return newPlans;
    });
  };

  if (!isClient) {
    return (
        <MobileLayout>
            <PageHeader title="Meal Plan" subtitle="This week's menu" />
            <div className="text-center p-8">Loading meal plans...</div>
        </MobileLayout>
    )
  }

  return (
    <>
    <MobileLayout>
      <PageHeader
        title="Meal Plan"
        subtitle="This week's menu"
        action={
          <Button size="sm" className="gap-1.5" onClick={() => setIsSetMealOpen(true)}>
            <Plus className="h-4 w-4" />
            Set Plan
          </Button>
        }
      />

      <div className="space-y-3 px-5">


        {weekToShow.map((day) => {
          const dateKey = format(day, 'yyyy-MM-dd');
          const plan = mealPlans[dateKey];
          return (
            <Card key={dateKey} className="border border-divider shadow-subtle" onClick={() => handleDateSelect(day)}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex flex-col items-center w-12">
                  <p className="text-xs font-medium text-text-secondary">{format(day, 'E')}</p>
                  <p className="text-lg font-semibold">{format(day, 'd')}</p>
                </div>
                <div className="flex-1 space-y-2">
                  {plan?.breakfast || plan?.lunch || plan?.dinner ? (
                    <>
                      {plan.breakfast && <MealItem mealType="Breakfast" meal={plan.breakfast} />}
                      {plan.lunch && <MealItem mealType="Lunch" meal={plan.lunch} />}
                      {plan.dinner && <MealItem mealType="Dinner" meal={plan.dinner} />}
                    </>
                  ) : (
                    <p className="text-sm text-text-tertiary">No meals planned.</p>
                  )}
                </div>
                 <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <div className="flex flex-col gap-2">
                        <MealDot meal={plan?.breakfast} />
                        <MealDot meal={plan?.lunch} />
                        <MealDot meal={plan?.dinner} />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="left" className="max-w-xs p-2 text-xs">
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
              </CardContent>
            </Card>
          )
        })}
      </div>
    </MobileLayout>
    <SetMealDialog 
        open={isSetMealOpen} 
        onOpenChange={setIsSetMealOpen} 
        onSetMeal={handleSetMeal}
        selectedDate={selectedDate}
        mealPlans={mealPlans}
        members={members}
    />
    </>
  );
};

const MealItem = ({ mealType, meal }: { mealType: string, meal: Meal }) => (
  <div className="flex items-center justify-between">
    <div className="flex-1">
      <p className="text-sm font-medium text-foreground">{meal.name}</p>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p className="text-xs text-text-tertiary">{mealType}</p>
        {meal.ingredients.length > 0 && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                  <button className="flex items-center gap-1 text-xs text-text-tertiary hover:text-foreground">
                      <Utensils className="h-3 w-3" />
                      <span>{meal.ingredients.length} ingredients</span>
                  </button>
              </TooltipTrigger>
              <TooltipContent>
                  <p className="font-medium text-foreground">Ingredients</p>
                  <ul className="list-disc pl-4 text-text-secondary">
                      {meal.ingredients.map(ing => <li key={ing}>{ing}</li>)}
                  </ul>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
    <div className="flex items-center gap-2 pl-2">
      <p className="text-xs text-text-secondary">By {meal.preparedBy}</p>
      <Avatar className="h-6 w-6 border border-divider">
        <AvatarFallback className="bg-secondary text-[9px] font-medium">
          {meal.initials}
        </AvatarFallback>
      </Avatar>
    </div>
  </div>
);

export default MealPlans;
