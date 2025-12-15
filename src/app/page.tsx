import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { TodayCard } from "@/components/home/TodayCard";
import { HouseStatus } from "@/components/home/HouseStatus";
import { QuickActions } from "@/components/home/QuickActions";
import { RoommateBalances } from "@/components/home/RoommateBalances";
import { TodaysMealsCard } from "@/components/home/TodaysMealsCard";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { NotesFeed } from "@/components/home/NotesFeed";

const Index = () => {
  return (
    <MobileLayout>
      <PageHeader
        title="Kilimani Apt B"
        subtitle="4 roommates"
        action={
          <Avatar className="h-9 w-9 border border-divider">
            <AvatarFallback className="bg-foreground text-xs font-medium text-primary-foreground">
              ME
            </AvatarFallback>
          </Avatar>
        }
      />

      <div className="space-y-5 px-5">
        <TodayCard />
        <NotesFeed />
        <HouseStatus />
        <QuickActions />
        <RoommateBalances />
        <TodaysMealsCard />
      </div>
    </MobileLayout>
  );
};

export default Index;
