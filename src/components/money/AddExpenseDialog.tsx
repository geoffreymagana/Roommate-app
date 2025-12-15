
"use client"
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Expense } from '@/app/money/page';
import { expenseCategories, ExpenseCategory } from '@/lib/categories';

interface AddExpenseDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddExpense: (expense: Omit<Expense, 'id' | 'paidBy' | 'initials' | 'date'>) => void;
}

export function AddExpenseDialog({ open, onOpenChange, onAddExpense }: AddExpenseDialogProps) {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<ExpenseCategory['name']>('other');
    const { toast } = useToast();

    const handleSubmit = () => {
        if (!title || !amount) {
            toast({
                variant: "destructive",
                title: "Missing Fields",
                description: "Please enter a title and amount for the expense."
            });
            return;
        }

        onAddExpense({
            title,
            amount: parseFloat(amount),
            category,
        });

        toast({
            title: "Expense Added",
            description: `${title} has been added to your expenses.`
        });
        
        setTitle('');
        setAmount('');
        setCategory('other');
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add a New Expense</DialogTitle>
                    <DialogDescription>Enter the details for the new expense.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="expense-title">Title</Label>
                        <Input id="expense-title" placeholder="e.g., Weekly Groceries" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="expense-amount">Amount (KES)</Label>
                        <Input id="expense-amount" type="number" placeholder="e.g., 5000" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="expense-category">Category</Label>
                        <Select value={category} onValueChange={(value) => setCategory(value as ExpenseCategory['name'])}>
                            <SelectTrigger id="expense-category">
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
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSubmit}>Add Expense</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
