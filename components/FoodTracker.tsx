'use client';

import { useDashboardStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { Trash2 } from 'lucide-react';

const DAILY_CALORIE_TARGET = 1800;

export function FoodTracker() {
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'snack' | 'dinner'>('breakfast');
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  
  const { addMealLog, removeMealLog, getTodayMeals, getTodayCalories } = useDashboardStore();
  
  const todayMeals = getTodayMeals();
  const totalCalories = getTodayCalories();
  const mealsByType = {
    breakfast: todayMeals.filter(m => m.mealType === 'breakfast'),
    lunch: todayMeals.filter(m => m.mealType === 'lunch'),
    snack: todayMeals.filter(m => m.mealType === 'snack'),
    dinner: todayMeals.filter(m => m.mealType === 'dinner'),
  };

  const handleAddMeal = () => {
    if (foodName && calories && !isNaN(parseFloat(calories))) {
      addMealLog({
        date: new Date().toISOString().split('T')[0],
        mealType,
        foodName,
        calories: parseFloat(calories),
      });
      setFoodName('');
      setCalories('');
    }
  };

  const MealSection = ({ type, label }: { type: 'breakfast' | 'lunch' | 'snack' | 'dinner'; label: string }) => {
    const meals = mealsByType[type];
    const subtotal = meals.reduce((sum, m) => sum + m.calories, 0);
    
    return (
      <div className="border-l-4 border-pink-300 pl-4 py-3">
        <h4 className="font-semibold text-gray-700 mb-2">{label}</h4>
        {meals.length === 0 ? (
          <p className="text-sm text-gray-400 italic">No meals added yet</p>
        ) : (
          <div className="space-y-2">
            {meals.map(meal => (
              <div key={meal.id} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                <div>
                  <p className="font-medium text-gray-700">{meal.foodName}</p>
                  <p className="text-xs text-gray-500">{meal.calories} cal</p>
                </div>
                <button
                  onClick={() => removeMealLog(meal.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <p className="text-sm font-semibold text-pink-600 text-right">Subtotal: {subtotal} cal</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Daily Summary */}
      <DashboardCard title="Calorie Summary" icon="🔥" delay={0.4}>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Today's Intake</span>
              <span className="text-sm font-bold text-pink-600">{totalCalories} cal</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-pink-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min((totalCalories / DAILY_CALORIE_TARGET) * 100, 100)}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-gray-600">Daily Target: {DAILY_CALORIE_TARGET} cal</p>
          <p className={`text-sm font-semibold ${totalCalories <= DAILY_CALORIE_TARGET ? 'text-green-600' : 'text-orange-600'}`}>
            {totalCalories > DAILY_CALORIE_TARGET 
              ? `+${totalCalories - DAILY_CALORIE_TARGET} over` 
              : `${DAILY_CALORIE_TARGET - totalCalories} remaining`}
          </p>
        </div>
      </DashboardCard>

      {/* Add Meal Form */}
      <DashboardCard title="Add Meal" icon="🍽️" delay={0.5}>
        <div className="space-y-3">
          <Select value={mealType} onValueChange={(value: any) => setMealType(value)}>
            <SelectTrigger className="border-pink-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="breakfast">Breakfast</SelectItem>
              <SelectItem value="lunch">Lunch</SelectItem>
              <SelectItem value="snack">Snack</SelectItem>
              <SelectItem value="dinner">Dinner</SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="Food name"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            className="border-pink-200"
          />
          <Input
            type="number"
            placeholder="Calories"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            className="border-pink-200"
          />
          <Button
            onClick={handleAddMeal}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white"
          >
            Add Meal
          </Button>
        </div>
      </DashboardCard>

      {/* Meals Log */}
      <DashboardCard title="Today's Meals" className="lg:col-span-1" delay={0.6}>
        <div className="space-y-4">
          <MealSection type="breakfast" label="🌅 Breakfast" />
          <MealSection type="lunch" label="🥗 Lunch" />
          <MealSection type="snack" label="🍎 Snacks" />
          <MealSection type="dinner" label="🍜 Dinner" />
        </div>
      </DashboardCard>
    </div>
  );
}
