'use client';

import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { FoodItem } from '@/types';

interface FoodSearchProps {
  onFoodAdded?: () => void;
}

const CATEGORIES = [
  { label: 'All',                 value: '',                      icon: '🍽️' },
  { label: 'Breakfast',           value: 'Breakfast',             icon: '🌅' },
  { label: 'Dal & Curries',       value: 'Dal & Curries',         icon: '🍛' },
  { label: 'Rice & Breads',       value: 'Rice dishes & breads',  icon: '🍚' },
  { label: 'Snacks',              value: 'Snacks & street food',  icon: '🥙' },
  { label: 'Sweets',              value: 'Sweets & desserts',     icon: '🍮' },
  { label: 'Beverages',           value: 'Beverages',             icon: '☕' },
];

const POPULAR_CHIPS = [
  'Idli', 'Masala Dosa', 'Biryani', 'Dal Makhani',
  'Roti', 'Paneer', 'Samosa', 'Chai', 'Poha', 'Upma',
];

const REGION_COLORS: Record<string, string> = {
  'South Indian':   'bg-green-100 text-green-700',
  'North Indian':   'bg-orange-100 text-orange-700',
  'Punjabi':        'bg-yellow-100 text-yellow-700',
  'Gujarati':       'bg-blue-100 text-blue-700',
  'Bengali':        'bg-pink-100 text-pink-700',
  'Hyderabadi':     'bg-red-100 text-red-700',
  'Pan-Indian':     'bg-purple-100 text-purple-700',
  'Maharashtra':    'bg-teal-100 text-teal-700',
  'Rajasthani':     'bg-amber-100 text-amber-700',
};

function getRegionColor(region?: string): string {
  if (!region) return 'bg-gray-100 text-gray-600';
  for (const key of Object.keys(REGION_COLORS)) {
    if (region.includes(key)) return REGION_COLORS[key];
  }
  return 'bg-gray-100 text-gray-600';
}

function MacroBar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-0.5">
      <div
        className={`h-1.5 rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${Math.min(100, (value / max) * 100)}%` }}
      />
    </div>
  );
}

export default function FoodSearch({ onFoodAdded }: FoodSearchProps) {
  const [query, setQuery]           = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [results, setResults]       = useState<FoodItem[]>([]);
  const [total, setTotal]           = useState(0);
  const [loading, setLoading]       = useState(false);
  const [searched, setSearched]     = useState(false);

  // ── Core search function ─────────────────────────────────────────
  const doSearch = async (q: string, category: string) => {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      if (q.trim())       params.set('q', q.trim());
      if (category)       params.set('category', category);
      params.set('limit', '24');

      const res = await axios.get(`/api/food?${params.toString()}`);

      if (res.data.error) {
        toast.error(res.data.error);
        setResults([]);
        setTotal(0);
      } else {
        const data: FoodItem[] = res.data.data || [];
        setResults(data);
        setTotal(res.data.total ?? data.length);
        if (data.length === 0) toast('No results found', { icon: '🔍' });
      }
    } catch (err: unknown) {
      const msg = axios.isAxiosError(err) && err.response?.data?.error
        ? err.response.data.error
        : 'Failed to search foods';
      toast.error(msg);
      setResults([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  // ── Event handlers ───────────────────────────────────────────────
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() && !activeCategory) {
      toast.error('Enter a food name or pick a category');
      return;
    }
    doSearch(query, activeCategory);
  };

  const handleChip = (chip: string) => {
    setQuery(chip);
    doSearch(chip, activeCategory);
  };

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    doSearch(query, cat);
  };

  // ── Add to daily log ─────────────────────────────────────────────
  const addToLog = (food: FoodItem) => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem('daily_food_log');
    const log = stored ? JSON.parse(stored) : {};
    if (!log[today]) log[today] = [];
    log[today].push({ ...food, addedAt: new Date().toISOString() });
    localStorage.setItem('daily_food_log', JSON.stringify(log));
    toast.success(`${food.label} added to daily log!`);
    onFoodAdded?.();
  };

  // ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">

      {/* Search Bar */}
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="flex-grow">
          <Input
            placeholder="Search Indian foods (e.g. idli, biryani, dal…)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button type="submit" loading={loading}>
          Search
        </Button>
      </form>

      {/* Category Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleCategory(cat.value)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
              activeCategory === cat.value
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Popular Indian chips */}
      {!searched && (
        <div>
          <p className="text-sm text-gray-500 mb-2">Popular Indian foods:</p>
          <div className="flex flex-wrap gap-2">
            {POPULAR_CHIPS.map((item) => (
              <button
                key={item}
                onClick={() => handleChip(item)}
                className="px-3 py-1.5 text-sm bg-orange-50 text-orange-700 border border-orange-100 rounded-full hover:bg-orange-100 transition-colors duration-200 font-medium"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-blue-600" />
        </div>
      )}

      {/* No results */}
      {!loading && searched && results.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-medium text-gray-500">No foods found</p>
          <p className="text-sm mt-1">Try a different search term or category.</p>
        </div>
      )}

      {/* Result count */}
      {!loading && results.length > 0 && (
        <p className="text-xs text-gray-400">
          Showing <span className="font-semibold text-gray-600">{results.length}</span> of{' '}
          <span className="font-semibold text-gray-600">{total}</span> results
        </p>
      )}

      {/* Results Grid */}
      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((food, index) => (
            <Card key={index} className="p-4 flex flex-col" hover>

              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0 pr-2">
                  <h4 className="font-semibold text-gray-900 text-sm leading-snug">{food.label}</h4>
                  {food.servingSize && (
                    <p className="text-xs text-gray-400 mt-0.5">{food.servingSize}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="text-lg font-bold text-orange-500 leading-none">{food.calories}</span>
                  <span className="text-xs text-gray-400 block leading-none">kcal</span>
                </div>
              </div>

              {/* Region + Category badges */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {food.region && (
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${getRegionColor(food.region)}`}>
                    {food.region}
                  </span>
                )}
                {food.category && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                    {food.category}
                  </span>
                )}
              </div>

              {/* Macros */}
              <div className="space-y-1.5 mb-3">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Protein</span>
                  <span className="font-semibold text-blue-600">{food.protein}g</span>
                </div>
                <MacroBar value={food.protein} max={40} color="bg-blue-400" />

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Carbs</span>
                  <span className="font-semibold text-green-600">{food.carbs}g</span>
                </div>
                <MacroBar value={food.carbs} max={80} color="bg-green-400" />

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Fat</span>
                  <span className="font-semibold text-yellow-600">{food.fat}g</span>
                </div>
                <MacroBar value={food.fat} max={40} color="bg-yellow-400" />

                {(food.fiber ?? 0) > 0 && (
                  <>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Fiber</span>
                      <span className="font-semibold text-purple-600">{food.fiber}g</span>
                    </div>
                    <MacroBar value={food.fiber!} max={15} color="bg-purple-400" />
                  </>
                )}
              </div>

              {/* Tags */}
              {food.tags && food.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {food.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-blue-500 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Add button — pushed to bottom */}
              <div className="mt-auto">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => addToLog(food)}
                >
                  + Add to Daily Log
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
