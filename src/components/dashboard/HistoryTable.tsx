'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '@/components/ui/Card';
import { HistoryEntry } from '@/types';

function getBMIBadge(category: string) {
  const map: Record<string, string> = {
    Underweight: 'bg-blue-100 text-blue-700',
    Normal: 'bg-green-100 text-green-700',
    Overweight: 'bg-yellow-100 text-yellow-700',
    Obese: 'bg-red-100 text-red-700',
  };
  return map[category] || 'bg-gray-100 text-gray-700';
}

function getGoalBadge(goal: string) {
  const map: Record<string, string> = {
    lose_weight: 'bg-orange-100 text-orange-700',
    maintain_weight: 'bg-blue-100 text-blue-700',
    gain_weight: 'bg-green-100 text-green-700',
  };
  return map[goal] || 'bg-gray-100 text-gray-700';
}

function formatGoal(goal: string) {
  return goal.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function HistoryTable() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('/api/history?limit=10');
        setHistory(res.data.data || []);
      } catch {
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <Card className="overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Recent History</h3>
        <span className="text-sm text-gray-400">{history.length} entries</span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <p className="text-4xl mb-3">📋</p>
          <p className="font-medium">No history yet</p>
          <p className="text-sm mt-1">Calculate your calories to start tracking.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Weight
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  BMI
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Calories
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Goal
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {history.map((entry, index) => (
                <tr key={entry._id || index} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {entry.createdAt
                      ? new Date(entry.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-gray-900">{entry.weight}</span>
                    <span className="text-xs text-gray-400 ml-1">kg</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{entry.bmi}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${getBMIBadge(
                          entry.bmiCategory
                        )}`}
                      >
                        {entry.bmiCategory}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-gray-900">{entry.calories}</span>
                    <span className="text-xs text-gray-400 ml-1">kcal</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${getGoalBadge(
                        entry.goal
                      )}`}
                    >
                      {formatGoal(entry.goal)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
