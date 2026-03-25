'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { HistoryEntry } from '@/types';
import Card from '@/components/ui/Card';

interface CaloriesChartProps {
  data: HistoryEntry[];
}

export default function CaloriesChart({ data }: CaloriesChartProps) {
  const chartData = [...data]
    .reverse()
    .slice(-10)
    .map((entry) => ({
      date: new Date(entry.createdAt || '').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      calories: entry.calories,
      bmr: entry.bmr,
    }));

  if (chartData.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Calorie Trend</h3>
        <div className="flex items-center justify-center h-48 text-gray-400">
          <div className="text-center">
            <p className="text-4xl mb-2">📊</p>
            <p className="text-sm">No data yet. Calculate your calories to see trends.</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Calorie Trend</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorBmr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              fontSize: 12,
            }}
            formatter={(value: number, name: string) => [
              `${value} kcal`,
              name === 'calories' ? 'Target Calories' : 'BMR',
            ]}
          />
          <Legend
            formatter={(value) => (value === 'calories' ? 'Target Calories' : 'BMR')}
            iconType="circle"
            iconSize={8}
          />
          <Area
            type="monotone"
            dataKey="calories"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#colorCalories)"
            dot={{ fill: '#3b82f6', r: 4 }}
          />
          <Area
            type="monotone"
            dataKey="bmr"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#colorBmr)"
            dot={{ fill: '#8b5cf6', r: 4 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
