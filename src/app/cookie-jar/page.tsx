"use client"
import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Minus, PiggyBank } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Transaction {
  id: string;
  type: "contribution" | "withdrawal";
  amount: number;
  by: string;
  initials: string;
  purpose: string;
  date: string;
}

const initialTransactions: Transaction[] = [
  { id: "1", type: "contribution", amount: 500, by: "You", initials: "ME", purpose: "Snacks Fund", date: "Dec 12" },
  { id: "2", type: "contribution", amount: 500, by: "Mike", initials: "MK", purpose: "Snacks Fund", date: "Dec 12" },
  { id: "3", type: "withdrawal", amount: 300, by: "Sarah", initials: "SR", purpose: "Movie night snacks", date: "Dec 10" },
  { id: "4", type: "contribution", amount: 200, by: "Alex", initials: "AX", purpose: "Water bottle refill", date: "Dec 9" },
];

const CookieJar = () => {
  const [transactions, setTransactions] = useState(initialTransactions);

  const totalBalance = transactions.reduce((acc, t) => {
    return t.type === "contribution" ? acc + t.amount : acc - t.amount;
  }, 0);

  return (
    <MobileLayout>
      <PageHeader
        title="Cookie Jar"
        subtitle="Shared funds for small spends"
      />
      <div className="space-y-6 px-5">
        <Card className="border border-divider shadow-subtle text-center">
            <CardHeader>
                <CardTitle className="text-sm font-medium text-text-secondary">Current Balance</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold text-foreground">
                    {totalBalance.toLocaleString()} KES
                </p>
            </CardContent>
            <CardFooter className="flex justify-center gap-2">
                <Button size="sm" className="gap-1.5">
                    <Plus className="h-4 w-4" />
                    Contribute
                </Button>
                <Button size="sm" variant="outline" className="gap-1.5 border-divider">
                    <Minus className="h-4 w-4" />
                    Withdraw
                </Button>
            </CardFooter>
        </Card>

        <section>
          <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
            Transaction History
          </h3>
          <div className="space-y-2">
            {transactions.map((t) => (
              <Card key={t.id} className="border border-divider shadow-subtle">
                <CardContent className="flex items-center gap-3 p-4">
                    <Avatar className="h-9 w-9 border border-divider">
                        <AvatarFallback className="bg-secondary text-xs font-medium">
                            {t.initials}
                        </AvatarFallback>
                    </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{t.purpose}</p>
                    <p className="text-xs text-text-tertiary">
                      {t.by} · {t.date}
                    </p>
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${t.type === 'contribution' ? 'text-success' : 'text-destructive'}`}>
                    {t.type === 'contribution' ? <Plus className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                    <span>{t.amount.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
             {transactions.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                    <PiggyBank className="mx-auto h-10 w-10 mb-3" />
                    <p className="text-sm">No transactions yet</p>
                    <p className="text-xs mt-1">Contribute to get started</p>
                </div>
             )}
          </div>
        </section>

      </div>
    </MobileLayout>
  );
};

export default CookieJar;
