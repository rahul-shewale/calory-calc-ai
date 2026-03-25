'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import MetricCard from '@/components/dashboard/MetricCard';
import HistoryTable from '@/components/dashboard/HistoryTable';
import WaterTracker from '@/components/dashboard/WaterTracker';
import CaloriesChart from '@/components/charts/CaloriesChart';
import WeightChart from '@/components/charts/WeightChart';
import BMIChart from '@/components/charts/BMIChart';
import { HistoryEntry } from '@/types';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login?callbackUrl=/dashboard');
    }
  }, [status, router]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('/api/history?limit=20');
        setHistory(res.data.data || []);
      } catch {
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };
    if (status === 'authenticated') {
      fetchHistory();
    }
  }, [status]);

  if (status === 'loading' || (status === 'unauthenticated')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  const latest = history[0];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Welcome back,{' '}
              <span className="gradient-text">
                {session?.user?.name?.split(' ')[0] || 'User'}
              </span>{' '}
              👋
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <Link
            href="/#calculator"
            className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-sm self-start"
          >
            + New Calculation
          </Link>
        </div>

        {/* Summary Metrics */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 animate-pulse h-28" />
            ))}
          </div>
        ) : latest ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              title="Target Calories"
              value={latest.calories}
              unit="kcal"
              icon="🎯"
              color="blue"
              description="From latest calculation"
            />
            <MetricCard
              title="Current BMI"
              value={latest.bmi}
              icon="⚖️"
              color={
                latest.bmiCategory === 'Normal'
                  ? 'green'
                  : latest.bmiCategory === 'Obese'
                  ? 'red'
                  : 'orange'
              }
              badge={latest.bmiCategory}
            />
            <MetricCard
              title="Current Weight"
              value={latest.weight}
              unit="kg"
              icon="💪"
              color="purple"
              description="From latest entry"
            />
            <MetricCard
              title="BMR"
              value={latest.bmr}
              unit="kcal"
              icon="🔥"
              color="orange"
              description="Resting metabolism"
            />
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-gray-200">
            <p className="text-5xl mb-3">📊</p>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No data yet</h3>
            <p className="text-gray-500 text-sm mb-4">
              Calculate your health metrics to see them here.
            </p>
            <Link
              href="/#calculator"
              className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Calculate Now
            </Link>
          </div>
        )}

        {/* Charts Row */}
        {history.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CaloriesChart data={history} />
            <WeightChart data={history} />
          </div>
        )}

        {history.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BMIChart data={history} />
            <WaterTracker />
          </div>
        )}

        {history.length === 0 && !loading && (
          <WaterTracker />
        )}

        {/* History Table */}
        <HistoryTable />
      </div>
    </div>
  );
}
