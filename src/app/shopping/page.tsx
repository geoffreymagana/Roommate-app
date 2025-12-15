
"use client";
import { useState, useMemo } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Share2, MoreVertical, ShoppingCart, Upload, List, Receipt, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Expense, Budget } from "@/app/money/page";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useIsClient } from "@/hooks/use-is-client";

interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: number | null;
  store: string | null;
  addedBy: string;
  isBought: boolean;
}

const initialShoppingLists: Record<string, ShoppingItem[]> = {
  "Weekly Groceries": [
    { id: "1", name: "Milk", quantity: 2, unit: "L", price: 180, store: "Naivas", addedBy: "Alex", isBought: false },
    { id: "2", name: "Bread", quantity: 1, unit: "pcs", price: 65, store: null, addedBy: "Jamie", isBought: false },
    { id: "3", name: "Eggs", quantity: 1, unit: "tray", price: 450, store: "Carrefour", addedBy: "Alex", isBought: true },
    { id: "4", name: "Rice", quantity: 2, unit: "kg", price: 280, store: null, addedBy: "Sam", isBought: false },
  ],
  "Cleaning Supplies": [
    { id: "5", name: "Dish Soap", quantity: 1, unit: "L", price: 250, store: "Naivas", addedBy: "You", isBought: false },
    { id: "6", name: "Sponges", quantity: 3, unit: "pcs", price: 100, store: null, addedBy: "You", isBought: false },
  ],
  "Misc": [],
};

const initialBudgets: Budget[] = [
    { category: "groceries", limit: 10000 },
    { category: "rent", limit: 20000 },
    { category: "electricity", limit: 4000 },
    { category: "water", limit: 1500 },
    { category: "wifi", limit: 4000 },
    { category: "other", limit: 5000 },
    { category: "shopping", limit: 15000 },
];


export default function Shopping() {
  const [shoppingLists, setShoppingLists] = useLocalStorage<Record<string, ShoppingItem[]>>("shoppingLists", initialShoppingLists);
  const [expenses, setExpenses] = useLocalStorage<Expense[]>("expenses", []);
  const [budgets] = useLocalStorage<Budget[]>("budgets", initialBudgets);

  const [activeList, setActiveList] = useState("Weekly Groceries");
  
  const [newItem, setNewItem] = useState("");
  const [newStore, setNewStore] = useState("");
  const [newQty, setNewQty] = useState("1");
  const [newUnit, setNewUnit] = useState("pcs");
  const [newPrice, setNewPrice] = useState("");
  const { toast } = useToast();
  const isClient = useIsClient();

  const items = shoppingLists[activeList] || [];

  const handleCheck = (id: string) => {
    const newShoppingLists = { ...shoppingLists };
    newShoppingLists[activeList] = newShoppingLists[activeList].map(item =>
      item.id === id ? { ...item, isBought: !item.isBought } : item
    );
    setShoppingLists(newShoppingLists);
  };

  const handleAddItem = () => {
    if (!newItem.trim()) return;
    
    const item: ShoppingItem = {
      id: Date.now().toString(),
      name: newItem.trim(),
      quantity: parseInt(newQty) || 1,
      unit: newUnit,
      price: newPrice ? parseFloat(newPrice) : null,
      store: newStore.trim() || null,
      addedBy: "You",
      isBought: false,
    };
    
    const newShoppingLists = { ...shoppingLists };
    newShoppingLists[activeList] = [...(newShoppingLists[activeList] || []), item];
    setShoppingLists(newShoppingLists);

    setNewItem("");
    setNewStore("");
    setNewQty("1");
    setNewPrice("");
    
    toast({
      icon: PlusCircle,
      title: "Item added",
      description: `${item.name} added to ${activeList}.`,
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText("Check out our shared shopping list!");
    toast({
      icon: Share2,
      title: "Copied to clipboard",
      description: "A shareable link has been copied.",
    });
  };
  
  const handleConvert = () => {
     const boughtItems = items.filter(item => item.isBought);
     if (boughtItems.length === 0) {
        toast({
            variant: "destructive",
            title: "No items to convert",
            description: "Mark some items as bought first.",
        });
        return;
     }

     const totalCost = boughtItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);
     const expenseCategory = activeList === "Weekly Groceries" ? "groceries" : "shopping";

     const newExpense: Expense = {
        id: `shop-${Date.now()}`,
        title: `${activeList} Shopping`,
        amount: totalCost,
        paidBy: "You", // This should be dynamic in a real app
        initials: "ME",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        category: expenseCategory,
     };

     setExpenses([...expenses, newExpense]);

     const newShoppingLists = { ...shoppingLists };
     newShoppingLists[activeList] = items.filter(item => !item.isBought);
     setShoppingLists(newShoppingLists);

     toast({
        icon: Receipt,
        title: "Converted to Expense",
        description: `An expense of KES ${totalCost.toLocaleString()} was created.`,
     });
  }

  const { remainingTotal, spentTotal } = useMemo(() => {
    return items.reduce((acc, item) => {
      const itemTotal = (item.price || 0) * item.quantity;
      if (item.isBought) {
        acc.spentTotal += itemTotal;
      } else {
        acc.remainingTotal += itemTotal;
      }
      return acc;
    }, { remainingTotal: 0, spentTotal: 0 });
  }, [items]);
  
  const budgetStatus = useMemo(() => {
    const budgetCategory = activeList === 'Weekly Groceries' ? 'groceries' : 'shopping';
    
    const relevantBudget = budgets.find(b => b.category === budgetCategory);
    if (!relevantBudget) return null;

    const totalSpentInCat = expenses
        .filter(e => e.category === budgetCategory)
        .reduce((sum, e) => sum + e.amount, 0);

    const currentListTotal = remainingTotal + spentTotal;
    const projectedTotal = totalSpentInCat + currentListTotal;
    
    const progress = (projectedTotal / relevantBudget.limit) * 100;
    const remainingBudget = relevantBudget.limit - projectedTotal;
    
    return { 
        progress, 
        remainingBudget, 
        isOverBudget: remainingBudget < 0, 
        budget: relevantBudget.limit,
        name: budgetCategory === 'groceries' ? 'Grocery Budget' : 'Shopping Budget'
    };
  }, [activeList, budgets, expenses, remainingTotal, spentTotal]);


  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const isListEmpty = items.length === 0;

  return (
    <MobileLayout>
      <PageHeader 
        title="Shopping List" 
        subtitle="Track shared purchases"
      />

      <div className="space-y-4 px-5">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Select value={activeList} onValueChange={setActiveList}>
                  <SelectTrigger className="w-auto border-0 shadow-none -ml-3 focus:ring-0">
                    <div className="flex items-center gap-2">
                        <List className="h-4 w-4" />
                        <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(shoppingLists).map(listName => (
                        <SelectItem key={listName} value={listName}>{listName}</SelectItem>
                    ))}
                  </SelectContent>
              </Select>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => toast({ title: "Receipt Upload", description: "This feature is coming soon!", icon: Upload })}>
                  <Upload className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <Input 
              placeholder="Item name" 
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
            />
             <Input
              placeholder="Store"
              value={newStore}
              onChange={(e) => setNewStore(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-2">
              <Input 
                type="number" 
                placeholder="Qty" 
                value={newQty}
                onChange={(e) => setNewQty(e.target.value)}
              />
              <Select value={newUnit} onValueChange={setNewUnit}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pcs">pcs</SelectItem>
                  <SelectItem value="kg">kg</SelectItem>
                  <SelectItem value="g">g</SelectItem>
                  <SelectItem value="L">L</SelectItem>
                  <SelectItem value="mL">mL</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">KES</span>
                <Input 
                    type="number" 
                    placeholder="Price" 
                    className="pl-10" 
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                />
             </div>
            <Button className="w-full" onClick={handleAddItem}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </CardContent>
        </Card>

        {isClient && budgetStatus && (
            <Card className={cn("border shadow-subtle", budgetStatus.isOverBudget ? "border-destructive/50 bg-destructive/10" : "border-divider")}>
                <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                         <h4 className="text-sm font-medium">{budgetStatus.name}</h4>
                         {budgetStatus.isOverBudget && <AlertTriangle className="h-4 w-4 text-destructive" />}
                    </div>
                    <Progress value={budgetStatus.progress > 100 ? 100 : budgetStatus.progress} className="h-2" />
                    <div className="flex justify-between items-center mt-2 text-xs">
                        <p className={cn("font-medium", budgetStatus.isOverBudget ? "text-destructive" : "text-text-secondary")}>
                            {budgetStatus.isOverBudget ? "Over budget by" : "Remaining:"} {formatCurrency(Math.abs(budgetStatus.remainingBudget))}
                        </p>
                        <p className="text-text-tertiary">{formatCurrency(budgetStatus.budget)}</p>
                    </div>
                </CardContent>
            </Card>
        )}

        <Card>
          <CardContent className="pt-4">
            {isListEmpty ? (
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="mx-auto h-10 w-10 mb-3" />
                <p className="text-sm">This shopping list is empty</p>
                <p className="text-xs mt-1">Add items above to get started</p>
              </div>
            ) : (
              <div className="space-y-1">
                {items.map(item => (
                  <div 
                    key={item.id} 
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors -mx-2"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Checkbox 
                        id={`item-${item.id}`} 
                        checked={item.isBought} 
                        onCheckedChange={() => handleCheck(item.id)}
                      />
                      <div className="flex-1 min-w-0">
                        <Label 
                          htmlFor={`item-${item.id}`} 
                          className={cn(
                            "text-sm cursor-pointer block",
                            item.isBought && "line-through text-muted-foreground"
                          )}
                        >
                          {item.name}
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          {item.addedBy}{item.store && ` • ${item.store}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {item.price ? formatCurrency(item.price) : "—"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} {item.unit}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          {!isListEmpty && (
            <CardFooter className="flex-col gap-4 border-t pt-4">
              <div className="flex w-full justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">To Buy</p>
                  <p className="font-semibold">{formatCurrency(remainingTotal)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Bought</p>
                  <p className="font-semibold text-muted-foreground">{formatCurrency(spentTotal)}</p>
                </div>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-full border-divider">Convert to Expense</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will add an expense of {formatCurrency(spentTotal)} for all bought items and remove them from the list.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConvert}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

            </CardFooter>
          )}
        </Card>
      </div>
    </MobileLayout>
  );
}
