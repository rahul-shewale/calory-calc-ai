'use client';

import { useState, useEffect, useCallback } from 'react';
import FoodSearch from '@/components/food/FoodSearch';
import Card from '@/components/ui/Card';
import { FoodItem } from '@/types';

interface LoggedFood extends FoodItem {
  addedAt: string;
}

export default function FoodPage() {
  const [dailyLog, setDailyLog] = useState<LoggedFood[]>([]);
  const [targetCalories, setTargetCalories] = useState<number | null>(null);

  const loadLog = useCallback(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem('daily_food_log');
    if (stored) {
      const log = JSON.parse(stored);
      setDailyLog(log[today] || []);
    }

    // Get target calories from last history entry if available
    const history = localStorage.getItem('latest_metrics');
    if (history) {
      const parsed = JSON.parse(history);
      setTargetCalories(parsed.targetCalories || null);
    }
  }, []);

  useEffect(() => {
    loadLog();
  }, [loadLog]);

  const totalCalories = dailyLog.reduce((sum, food) => sum + food.calories, 0);
  const totalProtein = dailyLog.reduce((sum, food) => sum + food.protein, 0);
  const totalCarbs = dailyLog.reduce((sum, food) => sum + food.carbs, 0);
  const totalFat = dailyLog.reduce((sum, food) => sum + food.fat, 0);
  const remaining = targetCalories ? targetCalories - totalCalories : null;

  const removeFood = (index: number) => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem('daily_food_log');
    if (stored) {
      const log = JSON.parse(stored);
      if (log[today]) {
        log[today].splice(index, 1);
        localStorage.setItem('daily_food_log', JSON.stringify(log));
        setDailyLog([...log[today]]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Food Search &amp; <span className="gradient-text">Nutrition Log</span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Search for foods, view nutrition info, and track your daily intake.
          </p>
        </div>

        {/* Daily Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-orange-500">{totalCalories}</p>
            <p className="text-xs text-gray-500 mt-0.5">Total kcal</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-500">{Math.round(totalProtein)}g</p>
            <p className="text-xs text-gray-500 mt-0.5">Protein</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-green-500">{Math.round(totalCarbs)}g</p>
            <p className="text-xs text-gray-500 mt-0.5">Carbs</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-yellow-500">{Math.round(totalFat)}g</p>
            <p className="text-xs text-gray-500 mt-0.5">Fat</p>
          </Card>
        </div>

        {/* Calorie Progress */}
        {targetCalories && (
          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-700">Daily Calorie Goal</span>
              <span className="text-sm text-gray-500">
                {totalCalories} / {targetCalories} kcal
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  totalCalories > targetCalories ? 'bg-red-500' : 'bg-blue-500'
                }`}
                style={{
                  width: `${Math.min(100, (totalCalories / targetCalories) * 100)}%`,
                }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">
              {remaining !== null && remaining > 0
                ? `${remaining} kcal remaining`
                : remaining !== null
                ? `${Math.abs(remaining)} kcal over goal`
                : ''}
            </p>
          </Card>
        )}

        {/* Search */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Search Foods</h2>
          <FoodSearch onFoodAdded={loadLog} />
        </Card>

        {/* Daily Log */}
        {dailyLog.length > 0 && (
          <Card className="overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Today&apos;s Food Log
              </h2>
              <span className="text-sm text-gray-400">{dailyLog.length} items</span>
            </div>
            <div className="divide-y divide-gray-50">
              {dailyLog.map((food, index) => (
                <div
                  key={index}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{food.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      P: {food.protein}g &bull; C: {food.carbs}g &bull; F: {food.fat}g
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-orange-500">{food.calories} kcal</span>
                    <button
                      onClick={() => removeFood(index)}
                      className="text-gray-300 hover:text-red-500 transition-colors text-lg leading-none"
                      aria-label="Remove food"
                    >
                      &times;
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-gray-700">Total Today</span>
                <div className="flex gap-4 text-gray-600">
                  <span>P: <strong>{Math.round(totalProtein)}g</strong></span>
                  <span>C: <strong>{Math.round(totalCarbs)}g</strong></span>
                  <span>F: <strong>{Math.round(totalFat)}g</strong></span>
                  <span className="font-bold text-orange-500">{totalCalories} kcal</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        {dailyLog.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p className="text-4xl mb-3">🍽️</p>
            <p className="font-medium text-gray-500">Your food log is empty</p>
            <p className="text-sm mt-1">Search for foods above and add them to your daily log.</p>
          </div>
        )}
      </div>
    </div>
  );
}
