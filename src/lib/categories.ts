import { Zap, Droplets, Wifi, ShoppingCart, Home, Utensils, LucideIcon } from "lucide-react";

export interface ExpenseCategory {
    name: "rent" | "electricity" | "water" | "wifi" | "groceries" | "shopping" | "other";
    label: string;
    icon: LucideIcon;
    color: string;
}

export const expenseCategories: ExpenseCategory[] = [
    { name: "rent", label: "Rent", icon: Home, color: "bg-red-500/10 text-red-600" },
    { name: "electricity", label: "Electricity", icon: Zap, color: "bg-yellow-500/10 text-yellow-600" },
    { name: "water", label: "Water", icon: Droplets, color: "bg-blue-500/10 text-blue-600" },
    { name: "wifi", label: "WiFi", icon: Wifi, color: "bg-purple-500/10 text-purple-600" },
    { name: "groceries", label: "Groceries", icon: ShoppingCart, color: "bg-green-500/10 text-green-600" },
    { name: "shopping", label: "Shopping", icon: ShoppingCart, color: "bg-pink-500/10 text-pink-600" },
    { name: "other", label: "Other", icon: Utensils, color: "bg-gray-500/10 text-gray-600" },
];

export const getCategoryByName = (name: ExpenseCategory['name']): ExpenseCategory | undefined => {
    return expenseCategories.find(cat => cat.name === name);
}
