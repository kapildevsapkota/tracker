'use client';

import { useDashboardStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { Trash2 } from 'lucide-react';

const WORKOUT_TYPES = {
  walking: { label: 'Walking', icon: '🚶‍♀️', calories: 4 },
  running: { label: 'Running', icon: '🏃‍♀️', calories: 10 },
  yoga: { label: 'Yoga', icon: '🧘‍♀️', calories: 3 },
  cycling: { label: 'Cycling', icon: '🚴‍♀️', calories: 8 },
  strength: { label: 'Strength Training', icon: '💪', calories: 6 },
  swimming: { label: 'Swimming', icon: '🏊‍♀️', calories: 11 },
};

export function WorkoutTracker() {
  const [workoutType, setWorkoutType] = useState('walking');
  const [duration, setDuration] = useState('');
  
  const { addWorkoutLog, getTodayWorkouts, removeWorkoutLog } = useDashboardStore();
  
  const todayWorkouts = getTodayWorkouts();
  const totalCaloriesBurned = todayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = todayWorkouts.reduce((sum, w) => sum + w.duration, 0);

  const handleAddWorkout = () => {
    if (duration && !isNaN(parseFloat(duration))) {
      const caloriesPerMin = WORKOUT_TYPES[workoutType as keyof typeof WORKOUT_TYPES]?.calories || 5;
      const caloriesBurned = Math.round(parseFloat(duration) * caloriesPerMin);
      
      addWorkoutLog({
        date: new Date().toISOString().split('T')[0],
        type: workoutType,
        duration: parseFloat(duration),
        caloriesBurned,
      });
      setDuration('');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calories Burned */}
      <DashboardCard title="Today's Activity" icon="⚡" delay={0.7}>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Calories Burned</p>
            <p className="text-3xl font-bold text-orange-500">{totalCaloriesBurned}</p>
            <p className="text-xs text-gray-500">cal</p>
          </div>
          <div className="bg-orange-50 p-3 rounded">
            <p className="text-sm font-medium text-gray-700">Total Duration</p>
            <p className="text-2xl font-bold text-orange-600">{totalDuration}</p>
            <p className="text-xs text-gray-500">minutes</p>
          </div>
        </div>
      </DashboardCard>

      {/* Add Workout Form */}
      <DashboardCard title="Log Workout" icon="🏋️" delay={0.8}>
        <div className="space-y-3">
          <Select value={workoutType} onValueChange={setWorkoutType}>
            <SelectTrigger className="border-pink-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(WORKOUT_TYPES).map(([key, { label, icon }]) => (
                <SelectItem key={key} value={key}>
                  {icon} {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="number"
            placeholder="Duration (minutes)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="border-pink-200"
          />
          <Button
            onClick={handleAddWorkout}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white"
          >
            Log Workout
          </Button>
        </div>
      </DashboardCard>

      {/* Workouts List */}
      <DashboardCard title="Today's Workouts" delay={0.9}>
        {todayWorkouts.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No workouts logged yet</p>
        ) : (
          <div className="space-y-3">
            {todayWorkouts.map(workout => {
              const workoutInfo = WORKOUT_TYPES[workout.type as keyof typeof WORKOUT_TYPES];
              return (
                <div key={workout.id} className="flex items-center justify-between bg-orange-50 p-3 rounded">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{workoutInfo?.icon || '💪'}</span>
                    <div>
                      <p className="font-semibold text-gray-700">{workoutInfo?.label || workout.type}</p>
                      <p className="text-xs text-gray-600">{workout.duration} min • {workout.caloriesBurned} cal</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeWorkoutLog(workout.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
