
"use client"
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { Bill } from '@/app/money/page';
import { DatePicker } from '../ui/date-picker';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { HelpCircle } from 'lucide-react';
import { expenseCategories, ExpenseCategory } from '@/lib/categories';
import { ScrollArea } from '../ui/scroll-area';

export type Recurrence = {
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
    interval: number;
    ends: {
        type: 'never' | 'on' | 'after';
        value?: Date | number;
    }
}

export interface NewBillInfo {
    name: string;
    amount: number;
    dueDate: Date;
    isRecurring: boolean;
    recurrence?: Recurrence;
    category: ExpenseCategory['name'];
}

interface AddBillDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddBill: (billInfo: NewBillInfo) => void;
}

const EndTypeTooltipContent = ({type}: {type: 'never' | 'on' | 'after'}) => {
    switch (type) {
        case 'never':
            return "The bill will repeat indefinitely until manually stopped.";
        case 'on':
            return "The bill will stop repeating on and including the selected date.";
        case 'after':
            return "The bill will stop repeating after the specified number of occurrences.";
        default:
            return null;
    }
}

export function AddBillDialog({ open, onOpenChange, onAddBill }: AddBillDialogProps) {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<ExpenseCategory['name']>('rent');
    const [dueDate, setDueDate] = useState<Date | undefined>(new Date());
    const [isRecurring, setIsRecurring] = useState(false);
    
    // New recurrence state
    const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('monthly');
    const [interval, setInterval] = useState('1');
    const [endType, setEndType] = useState<'never' | 'on' | 'after'>('never');
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [endOccurrences, setEndOccurrences] = useState('12');
    
    const { toast } = useToast();

    const resetForm = () => {
        setName('');
        setAmount('');
        setCategory('rent');
        setDueDate(new Date());
        setIsRecurring(false);
        setFrequency('monthly');
        setInterval('1');
        setEndType('never');
        setEndDate(undefined);
        setEndOccurrences('12');
    }

    const handleSubmit = () => {
        const parsedInterval = parseInt(interval, 10);

        if (!name || !amount || !dueDate) {
            toast({ variant: "destructive", title: "Missing Fields", description: "Please fill out name, amount, and start date." });
            return;
        }

        let recurrence: Recurrence | undefined = undefined;
        if (isRecurring) {
            if (!parsedInterval || parsedInterval < 1) {
                toast({ variant: "destructive", title: "Invalid Interval", description: "Repeat interval must be 1 or greater." });
                return;
            }

            recurrence = {
                frequency,
                interval: parsedInterval,
                ends: { type: endType }
            };

            if (endType === 'on' && !endDate) {
                toast({ variant: "destructive", title: "Missing End Date", description: "Please select an end date." });
                return;
            }
            if (endType === 'on' && endDate) {
                recurrence.ends.value = endDate;
            }

            if (endType === 'after') {
                const parsedOccurrences = parseInt(endOccurrences, 10);
                if (!parsedOccurrences || parsedOccurrences < 1) {
                    toast({ variant: "destructive", title: "Invalid Occurrences", description: "Number of occurrences must be 1 or greater." });
                    return;
                }
                recurrence.ends.value = parsedOccurrences;
            }
        }

        onAddBill({
            name,
            amount: parseFloat(amount),
            dueDate,
            isRecurring,
            recurrence,
            category,
        });
        
        toast({
            title: "Bill Added",
            description: `${name} has been added to your bills.`
        });

        resetForm();
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Add a New Bill</DialogTitle>
                    <DialogDescription>Enter bill details. Recurring bills will be generated automatically.</DialogDescription>
                </DialogHeader>
                <ScrollArea className="pr-6 -mr-6">
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="bill-name">Bill Name</Label>
                        <Input id="bill-name" placeholder="e.g., Rent" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="bill-category">Category</Label>
                        <Select value={category} onValueChange={(value) => setCategory(value as ExpenseCategory['name'])}>
                            <SelectTrigger id="bill-category">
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
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="bill-amount">Amount (KES)</Label>
                            <Input id="bill-amount" type="number" placeholder="e.g., 20000" value={amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="bill-due-date">{isRecurring ? 'Start Date' : 'Due Date'}</Label>
                            <DatePicker date={dueDate} setDate={setDueDate} />
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            <Label htmlFor="recurring-switch">Recurring Bill</Label>
                             <p className="text-xs text-muted-foreground">
                                Set this bill to repeat on a cycle.
                            </p>
                        </div>
                        <Switch
                            id="recurring-switch"
                            checked={isRecurring}
                            onCheckedChange={setIsRecurring}
                        />
                    </div>

                    {isRecurring && (
                        <div className="space-y-4 pt-2">
                            <div className="grid grid-cols-2 gap-4 items-end">
                                <div className='space-y-2'>
                                    <Label>Repeat every</Label>
                                    <div className="flex gap-2">
                                        <Input id="interval" type="number" value={interval} onChange={(e) => setInterval(e.target.value)} min="1" className='w-1/2' />
                                        <Select value={frequency} onValueChange={(v) => setFrequency(v as any)}>
                                            <SelectTrigger id="frequency">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="daily">Day(s)</SelectItem>
                                                <SelectItem value="weekly">Week(s)</SelectItem>
                                                <SelectItem value="monthly">Month(s)</SelectItem>
                                                <SelectItem value="yearly">Year(s)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                 <Label>Ends</Label>
                                 <div className="flex gap-2">
                                    <Select value={endType} onValueChange={(v) => setEndType(v as any)}>
                                        <SelectTrigger className='w-2/5'>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="never">Never</SelectItem>
                                            <SelectItem value="on">On date</SelectItem>
                                            <SelectItem value="after">After</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {endType === 'on' && (
                                        <DatePicker date={endDate} setDate={setEndDate} className='flex-1' />
                                    )}
                                    {endType === 'after' && (
                                        <div className='flex flex-1 items-center gap-2'>
                                            <Input type="number" value={endOccurrences} onChange={(e) => setEndOccurrences(e.target.value)} min="1" />
                                            <span className='text-sm text-muted-foreground'>occurrences</span>
                                        </div>
                                    )}
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button type="button" variant="ghost" size="icon" className='p-2 shrink-0'>
                                                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent className="max-w-xs">
                                                <EndTypeTooltipContent type={endType} />
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                 </div>
                            </div>
                        </div>
                    )}
                </div>
                </ScrollArea>
                <DialogFooter className="pt-4">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSubmit}>Add Bill</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
