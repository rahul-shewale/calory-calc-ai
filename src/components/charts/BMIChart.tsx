'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import { HistoryEntry } from '@/types';
import Card from '@/components/ui/Card';

interface BMIChartProps {
  data: HistoryEntry[];
}

function getBMIColor(bmi: number): string {
  if (bmi < 18.5) return '#3b82f6';
  if (bmi < 25) return '#10b981';
  if (bmi < 30) return '#f59e0b';
  return '#ef4444';
}

export default function BMIChart({ data }: BMIChartProps) {
  const chartData = [...data]
    .reverse()
    .slice(-10)
    .map((entry) => ({
      date: new Date(entry.createdAt || '').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      bmi: entry.bmi,
      category: entry.bmiCategory,
    }));

  if (chartData.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">BMI Trend</h3>
        <div className="flex items-center justify-center h-48 text-gray-400">
          <div className="text-center">
            <p className="text-4xl mb-2">📈</p>
            <p className="text-sm">No BMI data yet.</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-gray-900">BMI Trend</h3>
        <div className="flex gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
            Under
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
            Normal
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" />
            Over
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            Obese
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} />
          <YAxis
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            domain={[10, 40]}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              fontSize: 12,
            }}
            formatter={(value: number, _: string, props: { payload?: { category?: string } }) => [
              `${value} (${props.payload?.category || ''})`,
              'BMI',
            ]}
          />
          <ReferenceLine y={18.5} stroke="#93c5fd" strokeDasharray="4 4" />
          <ReferenceLine y={25} stroke="#6ee7b7" strokeDasharray="4 4" />
          <ReferenceLine y={30} stroke="#fcd34d" strokeDasharray="4 4" />
          <Bar dataKey="bmi" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={getBMIColor(entry.bmi)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
