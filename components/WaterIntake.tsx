'use client';

import { useDashboardStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { DashboardCard } from './DashboardCard';

const DAILY_WATER_GOAL = 3; // liters

export function WaterIntake() {
  const { waterIntake, updateWaterIntake } = useDashboardStore();
  const percentage = (waterIntake / DAILY_WATER_GOAL) * 100;

  const addWater = (amount: number) => {
    updateWaterIntake(Math.round((waterIntake + amount) * 10) / 10);
  };

  return (
    <DashboardCard title="Water Intake" icon="💧" delay={1}>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Today's Intake</span>
            <span className="text-sm font-bold text-blue-600">{waterIntake}L / {DAILY_WATER_GOAL}L</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Button
            onClick={() => addWater(0.25)}
            variant="outline"
            className="border-blue-200 hover:bg-blue-50"
          >
            +250ml
          </Button>
          <Button
            onClick={() => addWater(0.5)}
            variant="outline"
            className="border-blue-200 hover:bg-blue-50"
          >
            +500ml
          </Button>
          <Button
            onClick={() => addWater(1)}
            variant="outline"
            className="border-blue-200 hover:bg-blue-50"
          >
            +1L
          </Button>
        </div>

        <Button
          onClick={() => updateWaterIntake(0)}
          variant="ghost"
          className="w-full text-gray-500 hover:text-gray-700"
        >
          Reset for Tomorrow
        </Button>

        <p className="text-xs text-gray-500 text-center italic">
          Tip: Drink water consistently throughout the day for better PCOS management
        </p>
      </div>
    </DashboardCard>
  );
}
