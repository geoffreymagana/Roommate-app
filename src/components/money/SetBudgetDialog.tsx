
"use client"
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Budget } from '@/app/money/page';
import { expenseCategories, ExpenseCategory } from '@/lib/categories';

interface SetBudgetDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSetBudget: (budget: Budget) => void;
    budgets: Budget[];
}

export function SetBudgetDialog({ open, onOpenChange, onSetBudget, budgets }: SetBudgetDialogProps) {
    const [limit, setLimit] = useState('');
    const [category, setCategory] = useState<Budget['category']>('other');
    const { toast } = useToast();

    useEffect(() => {
        if(open) {
            const currentBudget = budgets.find(b => b.category === category);
            setLimit(currentBudget ? String(currentBudget.limit) : '');
        }
    }, [category, budgets, open]);


    const handleSubmit = () => {
        if (!limit) {
            toast({
                variant: "destructive",
                title: "Missing Limit",
                description: "Please enter a budget limit."
            });
            return;
        }

        onSetBudget({
            category,
            limit: parseFloat(limit),
        });

        toast({
            title: "Budget Set",
            description: `Budget for ${category} has been set to KES ${limit}.`
        });
        
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Set or Update Budget</DialogTitle>
                    <DialogDescription>Select a category and set its monthly budget limit.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                     <div className="space-y-2">
                        <Label htmlFor="budget-category">Category</Label>
                        <Select value={category} onValueChange={(value) => setCategory(value as Budget['category'])}>
                            <SelectTrigger id="budget-category">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {expenseCategories.map(cat => (
                                    <SelectItem key={cat.name} value={cat.name}>
                                        <div className="flex items-center gap-2">
                                            <cat.icon className="h-4 w-4" />
                                            <span>{cat.label}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="budget-limit">Budget Limit (KES)</Label>
                        <Input id="budget-limit" type="number" placeholder="e.g., 10000" value={limit} onChange={(e) => setLimit(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSubmit}>Set Budget</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
