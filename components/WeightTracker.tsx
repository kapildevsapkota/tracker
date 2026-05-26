'use client';

import { useDashboardStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function WeightTracker() {
  const [weight, setWeight] = useState('');
  const { currentWeight, targetWeight, addWeightLog, getWeeklyWeights, height } = useDashboardStore();
  
  const weeklyData = getWeeklyWeights();
  const weightLoss = currentWeight - targetWeight;
  const bmi = Math.round((currentWeight / ((height / 100) ** 2)) * 10) / 10;

  const handleAddWeight = () => {
    if (weight && !isNaN(parseFloat(weight))) {
      addWeightLog(parseFloat(weight));
      setWeight('');
    }
  };

  const chartData = weeklyData.map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: log.weight,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      {/* Current Stats */}
      <DashboardCard title="Current Weight" icon="⚖️" delay={0}>
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-pink-600">{currentWeight}</span>
            <span className="text-gray-500">kg</span>
          </div>
          <p className="text-sm text-gray-600">Target: {targetWeight} kg</p>
          <p className="text-sm font-semibold text-green-600">
            {weightLoss > 0 ? `${weightLoss.toFixed(1)} kg to go` : 'Goal reached!'}
          </p>
        </div>
      </DashboardCard>

      {/* BMI */}
      <DashboardCard title="BMI" icon="📊" delay={0.1}>
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-blue-600">{bmi}</span>
          </div>
          <p className="text-sm text-gray-600">Height: {(height / 100).toFixed(1)} m</p>
          <p className="text-sm text-gray-600">
            {bmi < 18.5 && 'Underweight'}
            {bmi >= 18.5 && bmi < 25 && 'Normal weight'}
            {bmi >= 25 && bmi < 30 && 'Overweight'}
            {bmi >= 30 && 'Obese'}
          </p>
        </div>
      </DashboardCard>

      {/* Quick Add Weight */}
      <DashboardCard title="Add Today's Weight" icon="➕" delay={0.2}>
        <div className="space-y-3">
          <Input
            type="number"
            step="0.1"
            placeholder="Enter weight in kg"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="border-pink-200"
          />
          <Button
            onClick={handleAddWeight}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white"
          >
            Add Weight
          </Button>
        </div>
      </DashboardCard>

      {/* Weight Progress Chart */}
      <DashboardCard title="Weekly Progress" className="lg:col-span-3" delay={0.3}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #pink-200' }}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#ec4899"
                dot={{ fill: '#ec4899', r: 5 }}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-gray-500 py-8">Start adding weights to see your progress!</p>
        )}
      </DashboardCard>
    </div>
  );
}
