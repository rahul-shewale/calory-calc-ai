'use client';

import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';
import { UserFormData, HealthResults, HistoryEntry } from '@/types';
import { exportToPDF } from '@/lib/pdf';

const activityOptions = [
  { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
  { value: 'lightly_active', label: 'Lightly Active (1-3 days/week)' },
  { value: 'active', label: 'Active (3-5 days/week)' },
  { value: 'very_active', label: 'Very Active (6-7 days/week)' },
];

const goalOptions = [
  { value: 'lose_weight', label: 'Lose Weight (-500 kcal/day)' },
  { value: 'maintain_weight', label: 'Maintain Weight' },
  { value: 'gain_weight', label: 'Gain Weight (+500 kcal/day)' },
];

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
];

interface FormErrors {
  age?: string;
  height?: string;
  weight?: string;
}

export default function HealthForm() {
  const [formData, setFormData] = useState<UserFormData>({
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    activityLevel: 'lightly_active',
    goal: 'maintain_weight',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<HealthResults | null>(null);
  const [exportLoading, setExportLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.age || formData.age < 1 || formData.age > 120) {
      newErrors.age = 'Age must be between 1 and 120';
    }
    if (!formData.height || formData.height < 50 || formData.height > 300) {
      newErrors.height = 'Height must be between 50 and 300 cm';
    }
    if (!formData.weight || formData.weight < 10 || formData.weight > 500) {
      newErrors.weight = 'Weight must be between 10 and 500 kg';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof UserFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const calcRes = await axios.post('/api/calculate', formData);
      const healthResults: HealthResults = calcRes.data.data;
      setResults(healthResults);

      // Save to history
      await axios.post('/api/history', {
        ...formData,
        calories: healthResults.targetCalories,
        bmi: healthResults.bmi,
        bmiCategory: healthResults.bmiCategory,
        bmr: healthResults.bmr,
      });

      toast.success('Health metrics calculated!');
      window.scrollTo({ top: document.getElementById('results')?.offsetTop || 0, behavior: 'smooth' });
    } catch (err: unknown) {
      const message =
        axios.isAxiosError(err) ? err.response?.data?.error : 'Calculation failed';
      toast.error(message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    if (!results) return;
    const text =
      `My Health Report:\n` +
      `BMR: ${results.bmr} kcal/day\n` +
      `Daily Target: ${results.targetCalories} kcal/day\n` +
      `BMI: ${results.bmi} (${results.bmiCategory})\n` +
      `Protein: ${results.macros.protein}g | Carbs: ${results.macros.carbs}g | Fat: ${results.macros.fat}g\n` +
      `Tracked with CalTracker - http://localhost:3000`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
  };

  const handleExportPDF = async () => {
    if (!results) return;
    setExportLoading(true);
    try {
      const historyEntry: HistoryEntry = {
        ...formData,
        calories: results.targetCalories,
        bmi: results.bmi,
        bmiCategory: results.bmiCategory,
        bmr: results.bmr,
        createdAt: new Date().toISOString(),
      };
      await exportToPDF(historyEntry, results);
      toast.success('PDF exported!');
    } catch {
      toast.error('Failed to export PDF');
    } finally {
      setExportLoading(false);
    }
  };

  const getMacroPercent = (value: number, type: 'protein' | 'carbs' | 'fat') => {
    if (!results) return 0;
    const kcal = type === 'fat' ? value * 9 : value * 4;
    return Math.round((kcal / results.targetCalories) * 100);
  };

  return (
    <div className="space-y-8">
      {/* Form Card */}
      <Card className="p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculate Your Health Metrics</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input
              label="Age"
              type="number"
              min={1}
              max={120}
              value={formData.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
              error={errors.age}
              helperText="Years (1-120)"
            />
            <Select
              label="Gender"
              options={genderOptions}
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value as 'male' | 'female')}
            />
            <Input
              label="Height"
              type="number"
              min={50}
              max={300}
              value={formData.height}
              onChange={(e) => handleChange('height', parseInt(e.target.value) || 0)}
              error={errors.height}
              helperText="Centimeters (50-300)"
            />
            <Input
              label="Weight"
              type="number"
              min={10}
              max={500}
              value={formData.weight}
              onChange={(e) => handleChange('weight', parseInt(e.target.value) || 0)}
              error={errors.weight}
              helperText="Kilograms (10-500)"
            />
            <Select
              label="Activity Level"
              options={activityOptions}
              value={formData.activityLevel}
              onChange={(e) =>
                handleChange('activityLevel', e.target.value as UserFormData['activityLevel'])
              }
            />
            <Select
              label="Goal"
              options={goalOptions}
              value={formData.goal}
              onChange={(e) => handleChange('goal', e.target.value as UserFormData['goal'])}
            />
          </div>
          <Button type="submit" loading={loading} size="lg" className="w-full sm:w-auto">
            Calculate My Health Metrics
          </Button>
        </form>
      </Card>

      {/* Results */}
      {results && (
        <div id="results" className="space-y-6 animate-fade-in">
          {/* Main Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              title="Daily Target"
              value={results.targetCalories}
              unit="kcal"
              icon="🎯"
              color="blue"
              description="Calories to reach your goal"
            />
            <MetricCard
              title="BMR"
              value={results.bmr}
              unit="kcal"
              icon="🔥"
              color="orange"
              description="Calories burned at rest"
            />
            <MetricCard
              title="TDEE"
              value={results.tdee}
              unit="kcal"
              icon="⚡"
              color="purple"
              description="Total daily energy expenditure"
            />
            <MetricCard
              title="BMI"
              value={results.bmi}
              icon="⚖️"
              color={
                results.bmiCategory === 'Normal'
                  ? 'green'
                  : results.bmiCategory === 'Obese'
                  ? 'red'
                  : 'orange'
              }
              badge={results.bmiCategory}
              description="Body Mass Index"
            />
          </div>

          {/* Macros */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Macronutrients</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Protein */}
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🥩</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">{results.macros.protein}g</p>
                <p className="text-sm text-gray-500 mt-0.5">Protein</p>
                <p className="text-xs text-gray-400">{getMacroPercent(results.macros.protein, 'protein')}% of calories</p>
                <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-blue-500 transition-all duration-700"
                    style={{ width: '30%' }}
                  />
                </div>
              </div>
              {/* Carbs */}
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🌾</span>
                </div>
                <p className="text-2xl font-bold text-green-600">{results.macros.carbs}g</p>
                <p className="text-sm text-gray-500 mt-0.5">Carbohydrates</p>
                <p className="text-xs text-gray-400">{getMacroPercent(results.macros.carbs, 'carbs')}% of calories</p>
                <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-green-500 transition-all duration-700"
                    style={{ width: '45%' }}
                  />
                </div>
              </div>
              {/* Fat */}
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🥑</span>
                </div>
                <p className="text-2xl font-bold text-yellow-600">{results.macros.fat}g</p>
                <p className="text-sm text-gray-500 mt-0.5">Fat</p>
                <p className="text-xs text-gray-400">{getMacroPercent(results.macros.fat, 'fat')}% of calories</p>
                <div className="mt-2 w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-yellow-500 transition-all duration-700"
                    style={{ width: '25%' }}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Weight Goal Info */}
          {results.weightGoal.weeklyChange !== 0 && (
            <Card className="p-5 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-100">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="font-semibold text-gray-900">Weekly Progress</p>
                  <p className="text-sm text-gray-600 mt-0.5">
                    At your target calories, you will{' '}
                    {results.weightGoal.weeklyChange < 0 ? 'lose' : 'gain'}{' '}
                    approximately{' '}
                    <span className="font-semibold text-blue-600">
                      {Math.abs(results.weightGoal.weeklyChange)} kg/week
                    </span>
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" onClick={handleShare} className="border border-green-200 text-green-700 hover:bg-green-50">
              <span>📱</span> Share on WhatsApp
            </Button>
            <Button
              variant="secondary"
              onClick={handleExportPDF}
              loading={exportLoading}
              className="border border-gray-200"
            >
              <span>📄</span> Export PDF Report
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
