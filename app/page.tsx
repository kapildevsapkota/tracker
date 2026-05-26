'use client';

import { useDashboardStore } from '@/lib/store';
import { WeightTracker } from '@/components/WeightTracker';
import { FoodTracker } from '@/components/FoodTracker';
import { WorkoutTracker } from '@/components/WorkoutTracker';
import { WaterIntake } from '@/components/WaterIntake';
import { MotivationCard } from '@/components/MotivationCard';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const { userName, currentWeight, targetWeight } = useDashboardStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const weightLoss = currentWeight - targetWeight;
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Welcome, {userName}! 👋
          </h1>
          <p className="text-gray-600 text-lg">{today}</p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-pink-100">
              <p className="text-gray-600 text-sm font-medium">Current Weight</p>
              <p className="text-2xl font-bold text-pink-600">{currentWeight} kg</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-purple-100">
              <p className="text-gray-600 text-sm font-medium">Target Weight</p>
              <p className="text-2xl font-bold text-purple-600">{targetWeight} kg</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-green-100 col-span-2 sm:col-span-1">
              <p className="text-gray-600 text-sm font-medium">To Go</p>
              <p className="text-2xl font-bold text-green-600">{weightLoss.toFixed(1)} kg</p>
            </div>
          </div>
        </motion.div>

        {/* Main Dashboard Content */}
        <div className="space-y-6">
          {/* Weight Tracking Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📈 Weight Tracking</h2>
            <WeightTracker />
          </section>

          {/* Daily Tracking Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📊 Daily Tracking</h2>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3">
                <FoodTracker />
              </div>
              <div className="lg:col-span-1 space-y-6">
                <WaterIntake />
                <MotivationCard />
              </div>
            </div>
          </section>

          {/* Workout Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">💪 Activity & Workouts</h2>
            <WorkoutTracker />
          </section>

          {/* Tips Section */}
          <section className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">💡 PCOS-Friendly Tips</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">🥗 Nutrition Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Focus on whole grains, lean protein, and healthy fats</li>
                  <li>• Include vegetables in every meal</li>
                  <li>• Avoid processed sugars and refined carbs</li>
                  <li>• Stay consistent with meal times</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">🏃‍♀️ Exercise Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Start with 30 mins of walking daily</li>
                  <li>• Include strength training 2-3x per week</li>
                  <li>• Try low-impact exercises like yoga</li>
                  <li>• Stay consistent, even with light activity</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">💧 Hydration Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Drink 3+ liters of water daily</li>
                  <li>• Start your day with a glass of water</li>
                  <li>• Herbal teas count towards hydration</li>
                  <li>• Drink before, during, and after exercise</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">😴 Lifestyle Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Get 7-9 hours of quality sleep</li>
                  <li>• Manage stress through meditation</li>
                  <li>• Track your progress regularly</li>
                  <li>• Celebrate small wins daily</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="text-center py-8 border-t border-pink-100">
            <p className="text-gray-600">
              Remember: Progress over perfection. You&apos;re doing amazing! 💪
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Your data is saved locally on your device. Keep tracking for better results!
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
