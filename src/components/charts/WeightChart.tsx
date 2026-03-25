'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { HistoryEntry } from '@/types';
import Card from '@/components/ui/Card';

interface WeightChartProps {
  data: HistoryEntry[];
}

export default function WeightChart({ data }: WeightChartProps) {
  const chartData = [...data]
    .reverse()
    .slice(-10)
    .map((entry) => ({
      date: new Date(entry.createdAt || '').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      weight: entry.weight,
    }));

  const avgWeight =
    chartData.length > 0
      ? Math.round(chartData.reduce((sum, d) => sum + d.weight, 0) / chartData.length)
      : 0;

  if (chartData.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Weight Trend</h3>
        <div className="flex items-center justify-center h-48 text-gray-400">
          <div className="text-center">
            <p className="text-4xl mb-2">⚖️</p>
            <p className="text-sm">No weight data yet.</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Weight Trend</h3>
        <span className="text-sm text-gray-500">Avg: {avgWeight} kg</span>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} />
          <YAxis
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            domain={['dataMin - 2', 'dataMax + 2']}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              fontSize: 12,
            }}
            formatter={(value: number) => [`${value} kg`, 'Weight']}
          />
          {avgWeight > 0 && (
            <ReferenceLine
              y={avgWeight}
              stroke="#d1d5db"
              strokeDasharray="4 4"
              label={{ value: 'avg', fontSize: 10, fill: '#9ca3af' }}
            />
          )}
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#10b981"
            strokeWidth={2.5}
            dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
