
"use client"
import { useMemo, useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowUpRight, ArrowDownLeft, Zap, Droplets, Wifi, ShoppingCart, Home, Utensils, CheckCircle, Clock, PiggyBank, Receipt, FilePlus, MoreVertical, Edit, Trash2, CreditCard } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { AddBillDialog, NewBillInfo, Recurrence } from "@/components/money/AddBillDialog";
import { AddExpenseDialog } from "@/components/money/AddExpenseDialog";
import { SetBudgetDialog } from "@/components/money/SetBudgetDialog";
import { addDays, addMonths, addWeeks, addYears, format } from "date-fns";
import { useIsClient } from "@/hooks/use-is-client";
import { ExpenseCategory, expenseCategories, getCategoryByName } from "@/lib/categories";


export interface Expense {
  id: string;
  title: string;
  amount: number;
  paidBy: string;
  initials: string;
  date: string;
  category: ExpenseCategory['name'];
}

const initialExpenses: Expense[] = [
  { id: "exp-1", title: "December Rent", amount: 20000, paidBy: "You", initials: "ME", date: "Dec 1", category: "rent" },
  { id: "exp-2", title: "WiFi", amount: 4000, paidBy: "Sarah", initials: "SR", date: "Dec 5", category: "wifi" },
  { id: "exp-3", title: "Groceries", amount: 2800, paidBy: "Mike", initials: "MK", date: "Dec 9", category: "groceries" },
];

export interface Bill {
    id: string;
    name: string;
    amount: number;
    dueDate: string;
    status: "paid" | "pending";
    isRecurring: boolean;
    recurrence?: Recurrence;
    category: ExpenseCategory['name'];
}

const initialBills: Bill[] = [
    { id: "bill-1", name: "Rent", amount: 20000, dueDate: "Dec 1, 2024", status: "paid", isRecurring: false, category: "rent" },
    { id: "bill-2", name: "Internet", amount: 4000, dueDate: "Dec 5, 2024", status: "paid", isRecurring: false, category: "wifi" },
    { id: "bill-3", name: "Electricity", amount: 3500, dueDate: "Dec 15, 2024", status: "pending", isRecurring: true, category: 'electricity' },
    { id: "bill-4", name: "Water", amount: 1200, dueDate: "Dec 20, 2024", status: "pending", isRecurring: false, category: 'water' },
];

interface Balance {
  name: string;
  initials: string;
  owes: number;
  owedBy: number;
}

const initialBalances: Balance[] = [
  { name: "You", initials: "ME", owes: 0, owedBy: 2500 },
  { name: "Mike", initials: "MK", owes: 1200, owedBy: 0 },
  { name: "Sarah", initials: "SR", owes: 800, owedBy: 0 },
  { name: "Alex", initials: "AX", owes: 500, owedBy: 0 },
];


export interface Budget {
  category: ExpenseCategory['name'];
  limit: number;
}

const initialBudgets: Budget[] = [
    { category: "groceries", limit: 10000 },
    { category: "rent", limit: 20000 },
    { category: "electricity", limit: 4000 },
    { category: "water", limit: 1500 },
    { category: "wifi", limit: 4000 },
    { category: "other", limit: 5000 },
    { category: "shopping", limit: 15000 },
];

const Money = () => {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>("expenses", initialExpenses);
  const [bills, setBills] = useLocalStorage<Bill[]>("bills", initialBills);
  const [budgets, setBudgets] = useLocalStorage<Budget[]>("budgets", initialBudgets);
  const [balances, setBalances] = useLocalStorage<Balance[]>("balances", initialBalances);

  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddBillOpen, setIsAddBillOpen] = useState(false);
  const [isSetBudgetOpen, setIsSetBudgetOpen] = useState(false);

  const { toast } = useToast();
  const isClient = useIsClient();

  const budgetData = useMemo(() => {
    return budgets.map(budget => {
      const spent = expenses
        .filter(e => e.category === budget.category)
        .reduce((sum, e) => sum + e.amount, 0);
      const remaining = budget.limit - spent;
      const progress = (spent / budget.limit) * 100;
      return { ...budget, spent, remaining, progress };
    });
  }, [expenses, budgets]);

  const addExpense = (expense: Omit<Expense, 'id' | 'paidBy' | 'initials' | 'date'>) => {
    const newExpense: Expense = {
        ...expense,
        id: `exp-${Date.now()}`,
        paidBy: "You",
        initials: "ME",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const addBill = (billInfo: NewBillInfo) => {
    const newBill: Bill = {
        id: `bill-${Date.now()}`,
        name: billInfo.name,
        amount: billInfo.amount,
        dueDate: format(billInfo.dueDate, "MMM d, yyyy"),
        status: "pending",
        isRecurring: billInfo.isRecurring,
        recurrence: billInfo.recurrence,
        category: billInfo.category,
    };
    setBills(prev => [...prev, newBill].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()));
  };
  
  const handleMarkAsPaid = (billId: string) => {
    const bill = bills.find(b => b.id === billId);
    if (!bill) return;

    setBills(prev => prev.map(b => b.id === billId ? { ...b, status: 'paid' } : b));
    
    addExpense({
        title: bill.name,
        amount: bill.amount,
        category: bill.category,
    });
    
    toast({
        icon: CheckCircle,
        title: "Bill Paid!",
        description: `${bill.name} has been marked as paid and added to expenses.`
    });
  }

  const setBudget = (budget: Budget) => {
    setBudgets(prev => {
        const existing = prev.find(b => b.category === budget.category);
        if (existing) {
            return prev.map(b => b.category === budget.category ? { ...b, limit: budget.limit } : b);
        }
        return [...prev, budget];
    });
  };

  const handleSettleUp = (name: string) => {
    toast({
        title: "Balance Settled",
        description: `You have settled your balance with ${name}.`,
        icon: CheckCircle
    })
  }

  const handleBillAction = (action: 'edit' | 'delete', bill: Bill) => {
    toast({
        title: 'Coming Soon!',
        description: `The "${action}" action for ${bill.name} is not yet implemented.`,
    });
  }

  const handleExpenseAction = (action: 'edit' | 'delete', expense: Expense) => {
     toast({
        title: 'Coming Soon!',
        description: `The "${action}" action for ${expense.title} is not yet implemented.`,
    });
  }
  
  const renderExpenses = () => {
    if (!isClient) {
      return <p className="text-sm text-center text-muted-foreground py-4">Loading expenses...</p>;
    }
    return expenses.map((expense) => {
      const category = getCategoryByName(expense.category);
      const Icon = category?.icon || Utensils;
      const color = category?.color || "bg-gray-500/10 text-gray-600";
      return (
        <Card key={expense.id} className="border border-divider shadow-subtle">
          <CardContent className="flex items-center gap-3 p-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${color}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{expense.title}</p>
              <p className="text-xs text-text-tertiary">
                Paid by {expense.paidBy} · {expense.date}
              </p>
            </div>
            <div className="flex items-center gap-1">
                <p className="text-sm font-semibold text-foreground">
                  {expense.amount.toLocaleString()} KES
                </p>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleExpenseAction('edit', expense)}>
                            <Edit className="mr-2 h-4 w-4"/>
                            <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExpenseAction('delete', expense)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4"/>
                            <span>Delete</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </CardContent>
        </Card>
      );
    });
  }


  return (
    <>
    <MobileLayout>
      <PageHeader
        title="Money"
        subtitle="Track expenses & balances"
        action={
            <Popover>
                <PopoverTrigger asChild>
                    <Button size="sm" className="gap-1.5">
                        <Plus className="h-4 w-4" />
                        Add New
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-2">
                    <div className="space-y-1">
                        <Button variant="ghost" className="w-full justify-start" onClick={() => setIsAddExpenseOpen(true)}>
                            <Receipt className="mr-2 h-4 w-4" />
                            New Expense
                        </Button>
                        <Button variant="ghost" className="w-full justify-start" onClick={() => setIsAddBillOpen(true)}>
                            <FilePlus className="mr-2 h-4 w-4" />
                            New Bill
                        </Button>
                        <Button variant="ghost" className="w-full justify-start" onClick={() => setIsSetBudgetOpen(true)}>
                            <PiggyBank className="mr-2 h-4 w-4" />
                            Set Budget
                        </Button>
                    </div>
                </PopoverContent>
            </Popover>
        }
      />

      <div className="px-5">
        <Tabs defaultValue="expenses" className="w-full">
          <TabsList className="mb-4 grid w-full grid-cols-4 bg-secondary">
            <TabsTrigger value="expenses" className="text-xs">Expenses</TabsTrigger>
            <TabsTrigger value="bills" className="text-xs">Bills</TabsTrigger>
            <TabsTrigger value="balances" className="text-xs">Balances</TabsTrigger>
            <TabsTrigger value="budgets" className="text-xs">Budgets</TabsTrigger>
          </TabsList>

          <TabsContent value="expenses" className="mt-0 space-y-3 animate-fade-in">
             <Button variant="outline" className="w-full border-dashed" onClick={() => setIsAddExpenseOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Expense
             </Button>
             {renderExpenses()}
          </TabsContent>
          
          <TabsContent value="bills" className="mt-0 space-y-3 animate-fade-in">
             <Button variant="outline" className="w-full border-dashed" onClick={() => setIsAddBillOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Bill
             </Button>
            {bills.map((bill) => (
                <Card key={bill.id} className="border border-divider shadow-subtle">
                  <CardContent className="flex items-center gap-3 p-4">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{bill.name}</p>
                      <p className="text-xs text-text-tertiary">
                        Due: {bill.dueDate}
                      </p>
                    </div>
                     <div className="text-right">
                        <p className="text-sm font-semibold text-foreground">
                          {bill.amount.toLocaleString()} KES
                        </p>
                        {bill.status === "paid" ? (
                            <Badge variant="outline" className="gap-1 border-green-500/50 bg-green-500/10 text-[11px] text-green-700 px-2 py-0.5">
                                <CheckCircle className="h-2.5 w-2.5" />
                                Paid
                            </Badge>
                        ) : (
                            <Badge variant="outline" className="gap-1 border-yellow-500/50 bg-yellow-500/10 text-[11px] text-yellow-700 px-2 py-0.5">
                                <Clock className="h-2.5 w-2.5" />
                                Pending
                            </Badge>
                        )}
                     </div>
                     <div className="flex items-center">
                        {bill.status === 'pending' && (
                            <Button size="sm" variant="outline" className="h-8 border-divider" onClick={() => handleMarkAsPaid(bill.id)}>Pay</Button>
                        )}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleMarkAsPaid(bill.id)} disabled={bill.status === 'paid'}>
                                    <CreditCard className="mr-2 h-4 w-4"/>
                                    <span>Mark as Paid</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleBillAction('edit', bill)}>
                                    <Edit className="mr-2 h-4 w-4"/>
                                    <span>Edit</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleBillAction('delete', bill)} className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4"/>
                                    <span>Delete</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                     </div>
                  </CardContent>
                </Card>
            ))}
          </TabsContent>


          <TabsContent value="balances" className="mt-0 space-y-3 animate-fade-in">
            <Card className="border border-divider shadow-subtle">
              <CardContent className="p-4">
                <div className="space-y-4">
                  {balances.map((person) => (
                    <div key={person.name} className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-divider">
                        <AvatarFallback className="bg-secondary text-xs font-medium">
                          {person.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{person.name}</p>
                        {person.owedBy > 0 && (
                          <div className="flex items-center gap-1 text-xs text-success">
                            <ArrowUpRight className="h-3 w-3" />
                            <span>Owed {person.owedBy.toLocaleString()} KES</span>
                          </div>
                        )}
                        {person.owes > 0 && (
                          <div className="flex items-center gap-1 text-xs text-warning">
                            <ArrowDownLeft className="h-3 w-3" />
                            <span>Owes {person.owes.toLocaleString()} KES</span>
                          </div>
                        )}
                      </div>
                      <Button variant="outline" size="sm" className="text-xs border-divider" onClick={() => handleSettleUp(person.name)}>
                        Settle
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="budgets" className="mt-0 space-y-3 animate-fade-in">
             <Button variant="outline" className="w-full border-dashed" onClick={() => setIsSetBudgetOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Set Budget
             </Button>
            {budgetData.map((budget) => {
                const category = getCategoryByName(budget.category);
                const Icon = category?.icon || Utensils;
                const color = category?.color || "bg-gray-500/10 text-gray-600";
                return (
                    <Card key={budget.category} className="border border-divider shadow-subtle">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${color}`}>
                                    <Icon className="h-4 w-4" />
                                </div>
                                <h4 className="text-sm font-medium capitalize text-foreground">{budget.category}</h4>
                            </div>
                            <Progress value={budget.progress} className="h-2 mb-2" />
                            <div className="flex justify-between text-xs">
                                <p className="text-text-secondary">
                                    Spent: <span className="font-medium text-foreground">{budget.spent.toLocaleString()}</span>
                                </p>
                                <p className={budget.remaining < 0 ? "text-destructive" : "text-text-secondary"}>
                                    {budget.remaining < 0 ? 'Overspent by' : 'Remaining'}: <span className="font-medium">{Math.abs(budget.remaining).toLocaleString()}</span>
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}
          </TabsContent>
        </Tabs>
      </div>
    </MobileLayout>
    <AddExpenseDialog open={isAddExpenseOpen} onOpenChange={setIsAddExpenseOpen} onAddExpense={addExpense} />
    <AddBillDialog open={isAddBillOpen} onOpenChange={setIsAddBillOpen} onAddBill={addBill} />
    <SetBudgetDialog open={isSetBudgetOpen} onOpenChange={setIsSetBudgetOpen} onSetBudget={setBudget} budgets={budgets} />
    </>
  );
};

export default Money;
