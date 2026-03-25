export interface UserFormData {
  age: number;
  gender: 'male' | 'female';
  height: number;
  weight: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'active' | 'very_active';
  goal: 'lose_weight' | 'maintain_weight' | 'gain_weight';
}

export interface HealthResults {
  bmr: number;
  tdee: number;
  targetCalories: number;
  bmi: number;
  bmiCategory: string;
  bmiColor: string;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  weightGoal: {
    weeklyChange: number;
    timeToGoal?: number;
  };
}

export interface HistoryEntry {
  _id?: string;
  userId?: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  activityLevel: string;
  goal: string;
  calories: number;
  bmi: number;
  bmiCategory: string;
  bmr: number;
  createdAt?: string;
}

export interface FoodItem {
  label: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber?: number;
  servingSize?: string;
  image?: string;
  category?: string;
  region?: string;
  tags?: string[];
}

export interface WaterEntry {
  amount: number;
  time: string;
}

export interface DailyCalorieEntry {
  date: string;
  consumed: number;
  target: number;
}
