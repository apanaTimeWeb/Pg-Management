export type TabType = 'daily' | 'menu' | 'complaints';
export type MealType = 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';
export interface FoodComplaint { id: string; student: string; room: string; issue: string; status: string; date: string; }
