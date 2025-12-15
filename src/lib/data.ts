export type User = {
  id: string;
  name: string;
  email: string;
};

export type Expense = {
  id: string;
  description: string;
  amount: number;
  paidBy: string;
  date: string;
};

export type Bill = {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  paid: boolean;
};

export type Chore = {
  id: string;
  name: string;
  assignedTo: string;
  dueDate: string;
  isCompleted: boolean;
};

export type ShoppingListItem = {
  id: string;
  name: string;
  category: 'Groceries' | 'Household' | 'Other';
  isBought: boolean;
  addedBy: string;
};

export const users: User[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex@roomease.app' },
  { id: '2', name: 'Mia Williams', email: 'mia@roomease.app' },
  { id: '3', name: 'Chris Lee', email: 'chris@roomease.app' },
];

const today = new Date();

export const expenses: Expense[] = [
  {
    id: '1',
    description: 'Groceries for the week',
    amount: 120.5,
    paidBy: 'Alex Johnson',
    date: new Date(today.setDate(today.getDate() - 2)).toISOString(),
  },
  {
    id: '2',
    description: 'Internet Bill',
    amount: 60.0,
    paidBy: 'Mia Williams',
    date: new Date(today.setDate(today.getDate() - 3)).toISOString(),
  },
  {
    id: '3',
    description: 'Pizza Night',
    amount: 45.0,
    paidBy: 'Chris Lee',
    date: new Date(today.setDate(today.getDate() - 5)).toISOString(),
  },
];

export const bills: Bill[] = [
  {
    id: '1',
    name: 'Rent',
    amount: 1800,
    dueDate: new Date(today.getFullYear(), today.getMonth() + 1, 1).toISOString(),
    paid: false,
  },
  {
    id: '2',
    name: 'Electricity',
    amount: 85.7,
    dueDate: new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 10
    ).toISOString(),
    paid: false,
  },
];

export const chores: Chore[] = [
  {
    id: '1',
    name: 'Clean the kitchen',
    assignedTo: 'Alex Johnson',
    dueDate: today.toISOString(),
    isCompleted: false,
  },
  {
    id: '2',
    name: 'Take out the trash',
    assignedTo: 'Mia Williams',
    dueDate: new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1
    ).toISOString(),
    isCompleted: true,
  },
  {
    id: '3',
    name: 'Vacuum living room',
    assignedTo: 'Chris Lee',
    dueDate: new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 2
    ).toISOString(),
    isCompleted: false,
  },
];

export const shoppingList: ShoppingListItem[] = [
  {
    id: '1',
    name: 'Milk',
    category: 'Groceries',
    isBought: false,
    addedBy: 'Alex Johnson',
  },
  {
    id: '2',
    name: 'Bread',
    category: 'Groceries',
    isBought: true,
    addedBy: 'Mia Williams',
  },
  {
    id: '3',
    name: 'Paper Towels',
    category: 'Household',
    isBought: false,
    addedBy: 'Chris Lee',
  },
  {
    id: '4',
    name: 'Light Bulbs',
    category: 'Household',
    isBought: false,
    addedBy: 'Alex Johnson',
  },
  {
    id: '5',
    name: 'Snacks',
    category: 'Other',
    isBought: false,
    addedBy: 'Mia Williams',
  },
  {
    id: '6',
    name: 'Eggs',
    category: 'Groceries',
    isBought: false,
    addedBy: 'Chris Lee',
  },
];
