import { UserFormData, HealthResults } from '@/types';

export function calculateBMR(data: UserFormData): number {
  // Mifflin-St Jeor Equation
  if (data.gender === 'male') {
    return 10 * data.weight + 6.25 * data.height - 5 * data.age + 5;
  } else {
    return 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
  }
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    lightly_active: 1.375,
    active: 1.55,
    very_active: 1.725,
  };
  return Math.round(bmr * (multipliers[activityLevel] || 1.2));
}

export function calculateTargetCalories(tdee: number, goal: string): number {
  switch (goal) {
    case 'lose_weight':
      return Math.round(tdee - 500);
    case 'gain_weight':
      return Math.round(tdee + 500);
    default:
      return tdee;
  }
}

export function calculateBMI(weight: number, height: number): number {
  const heightM = height / 100;
  return parseFloat((weight / (heightM * heightM)).toFixed(1));
}

export function getBMICategory(bmi: number): { category: string; color: string } {
  if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-500' };
  if (bmi < 25) return { category: 'Normal', color: 'text-green-500' };
  if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-500' };
  return { category: 'Obese', color: 'text-red-500' };
}

export function calculateMacros(targetCalories: number): { protein: number; carbs: number; fat: number } {
  return {
    protein: Math.round((targetCalories * 0.3) / 4),
    carbs: Math.round((targetCalories * 0.45) / 4),
    fat: Math.round((targetCalories * 0.25) / 9),
  };
}

export function calculateAll(data: UserFormData): HealthResults {
  const bmr = calculateBMR(data);
  const tdee = calculateTDEE(bmr, data.activityLevel);
  const targetCalories = calculateTargetCalories(tdee, data.goal);
  const bmi = calculateBMI(data.weight, data.height);
  const { category: bmiCategory, color: bmiColor } = getBMICategory(bmi);
  const macros = calculateMacros(targetCalories);

  const weeklyChange =
    data.goal === 'lose_weight' ? -0.5 : data.goal === 'gain_weight' ? 0.5 : 0;

  return {
    bmr: Math.round(bmr),
    tdee,
    targetCalories,
    bmi,
    bmiCategory,
    bmiColor,
    macros,
    weightGoal: { weeklyChange },
  };
}
