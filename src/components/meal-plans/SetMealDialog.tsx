"use client"
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { DailyPlan, Meal } from '@/app/meal-plans/page';
import { DatePicker } from '../ui/date-picker';
import { format } from 'date-fns';

interface SetMealDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSetMeal: (date: Date, mealType: 'breakfast' | 'lunch' | 'dinner', meal: Meal | null) => void;
    selectedDate?: Date;
    mealPlans: Record<string, Partial<DailyPlan>>;
    members: { name: string; initials: string; }[];
}

export function SetMealDialog({ open, onOpenChange, onSetMeal, selectedDate, mealPlans, members }: SetMealDialogProps) {
    const [date, setDate] = useState(selectedDate);
    const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner'>('dinner');
    const [mealName, setMealName] = useState('');
    const [preparedBy, setPreparedBy] = useState(members[0]?.name || '');
    const [ingredients, setIngredients] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        if (open && selectedDate) {
            setDate(selectedDate);
        }
    }, [open, selectedDate]);
    
    useEffect(() => {
        if (open && date) {
            const dateKey = format(date, 'yyyy-MM-dd');
            const meal = mealPlans[dateKey]?.[mealType];
            if (meal) {
                setMealName(meal.name);
                setPreparedBy(meal.preparedBy);
                setIngredients(meal.ingredients.join(', '));
            } else {
                setMealName('');
                setPreparedBy(members[0]?.name || '');
                setIngredients('');
            }
        }
    }, [open, date, mealType, mealPlans, members]);

    const handleSubmit = () => {
        if (!date) {
            toast({ variant: "destructive", title: "No date selected" });
            return;
        }

        if (!mealName && !preparedBy) {
            // Clear the meal
            onSetMeal(date, mealType, null);
            toast({
                title: "Meal Cleared",
                description: `${mealType.charAt(0).toUpperCase() + mealType.slice(1)} on ${format(date, 'PPP')} has been cleared.`
            });
            onOpenChange(false);
            return;
        }

        if (!mealName || !preparedBy) {
            toast({
                variant: "destructive",
                title: "Missing Fields",
                description: "Please fill out all fields to set a meal."
            });
            return;
        }

        const member = members.find(m => m.name === preparedBy);
        if (!member) {
            toast({ variant: "destructive", title: "Invalid member" });
            return;
        }

        const newMeal: Meal = {
            name: mealName,
            preparedBy: preparedBy,
            initials: member.initials,
            ingredients: ingredients ? ingredients.split(',').map(i => i.trim()).filter(i => i) : [],
        };

        onSetMeal(date, mealType, newMeal);
        
        toast({
            title: "Meal Plan Updated",
            description: `${mealType.charAt(0).toUpperCase() + mealType.slice(1)} on ${format(date, 'E')} has been set to ${mealName}.`
        });

        onOpenChange(false);
    }
    
    const handleClear = () => {
        if (date) {
            onSetMeal(date, mealType, null);
            toast({
                title: "Meal Cleared",
                description: `${mealType.charAt(0).toUpperCase() + mealType.slice(1)} on ${format(date, 'PPP')} has been cleared.`
            });
        }
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Set or Update a Meal</DialogTitle>
                    <DialogDescription>Select a day and meal to plan it for the week.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="meal-day">Day</Label>
                            <DatePicker date={date} setDate={setDate} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="meal-type">Meal</Label>
                            <Select value={mealType} onValueChange={(v) => setMealType(v as any)}>
                                <SelectTrigger id="meal-type">
                                    <SelectValue placeholder="Select meal" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="breakfast">Breakfast</SelectItem>
                                    <SelectItem value="lunch">Lunch</SelectItem>
                                    <SelectItem value="dinner">Dinner</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="meal-name">Meal Name</Label>
                        <Input id="meal-name" placeholder="e.g., Chicken Alfredo" value={mealName} onChange={(e) => setMealName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="prepared-by">Prepared By</Label>
                        <Select value={preparedBy} onValueChange={setPreparedBy}>
                            <SelectTrigger id="prepared-by">
                                <SelectValue placeholder="Select cook" />
                            </SelectTrigger>
                            <SelectContent>
                                {members.map(m => <SelectItem key={m.initials} value={m.name}>{m.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="ingredients">Ingredients (comma-separated)</Label>
                        <Textarea id="ingredients" placeholder="e.g., Chicken, Pasta, Cream" value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
                    </div>
                </div>
                <DialogFooter className='justify-between'>
                    <Button variant="destructive" onClick={handleClear}>Clear Meal</Button>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                        <Button onClick={handleSubmit}>Save Meal</Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
