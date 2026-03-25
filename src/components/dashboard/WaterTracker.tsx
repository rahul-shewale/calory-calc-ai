'use client';

import { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

const DAILY_GOAL = 2000; // ml
const CUP_SIZE = 250; // ml
const TOTAL_CUPS = DAILY_GOAL / CUP_SIZE; // 8

export default function WaterTracker() {
  const [waterMl, setWaterMl] = useState(0);
  const today = new Date().toDateString();

  useEffect(() => {
    const stored = localStorage.getItem('water_tracker');
    if (stored) {
      const { date, amount } = JSON.parse(stored);
      if (date === today) {
        setWaterMl(amount);
      } else {
        localStorage.setItem('water_tracker', JSON.stringify({ date: today, amount: 0 }));
      }
    }
  }, [today]);

  const saveWater = (amount: number) => {
    localStorage.setItem('water_tracker', JSON.stringify({ date: today, amount }));
  };

  const addWater = (ml: number) => {
    const newAmount = Math.min(waterMl + ml, DAILY_GOAL * 1.5);
    setWaterMl(newAmount);
    saveWater(newAmount);
    if (newAmount >= DAILY_GOAL && waterMl < DAILY_GOAL) {
      toast.success('Daily water goal reached!');
    } else {
      toast.success(`Added ${ml}ml of water`);
    }
  };

  const removeWater = () => {
    const newAmount = Math.max(0, waterMl - CUP_SIZE);
    setWaterMl(newAmount);
    saveWater(newAmount);
    toast.error('Removed 250ml');
  };

  const resetWater = () => {
    setWaterMl(0);
    saveWater(0);
    toast('Water tracker reset', { icon: '🔄' });
  };

  const filledCups = Math.floor(waterMl / CUP_SIZE);
  const progressPercent = Math.min(100, (waterMl / DAILY_GOAL) * 100);
  const remaining = Math.max(0, DAILY_GOAL - waterMl);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Water Intake</h3>
          <p className="text-sm text-gray-500">Daily goal: {DAILY_GOAL}ml (8 glasses)</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-xl">
          💧
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="font-semibold text-blue-600">{waterMl}ml</span>
          <span className="text-gray-400">
            {remaining > 0 ? `${remaining}ml remaining` : 'Goal reached!'}
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              progressPercent >= 100 ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1 text-right">{Math.round(progressPercent)}% of goal</p>
      </div>

      {/* Cup Indicators */}
      <div className="flex gap-2 flex-wrap mb-5">
        {Array.from({ length: TOTAL_CUPS }).map((_, i) => (
          <div
            key={i}
            className={`w-10 h-12 rounded-lg border-2 flex items-end justify-center pb-1 transition-all duration-300 ${
              i < filledCups
                ? 'border-blue-500 bg-blue-100'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <span className="text-xs">{i < filledCups ? '💧' : '○'}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant="primary"
          size="sm"
          onClick={() => addWater(250)}
          className="flex-1"
        >
          +250ml
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => addWater(500)}
          className="flex-1"
        >
          +500ml
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={removeWater}
          disabled={waterMl === 0}
        >
          -250ml
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetWater}
          className="text-gray-500"
        >
          Reset
        </Button>
      </div>
    </Card>
  );
}
