import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WeightLog {
  id: string;
  date: string;
  weight: number;
}

export interface MealLog {
  id: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  foodName: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fats?: number;
}

export interface WorkoutLog {
  id: string;
  date: string;
  type: string;
  duration: number; // minutes
  caloriesBurned: number;
}

interface DashboardStore {
  // User Profile
  userName: string;
  currentWeight: number;
  targetWeight: number;
  height: number; // in cm
  age: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active';
  
  // Tracking
  weightLogs: WeightLog[];
  mealLogs: MealLog[];
  workoutLogs: WorkoutLog[];
  waterIntake: number; // in liters
  
  // Actions
  setUserProfile: (profile: Partial<DashboardStore>) => void;
  addWeightLog: (weight: number) => void;
  addMealLog: (meal: Omit<MealLog, 'id'>) => void;
  removeMealLog: (id: string) => void;
  addWorkoutLog: (workout: Omit<WorkoutLog, 'id'>) => void;
  removeWorkoutLog: (id: string) => void;
  updateWaterIntake: (amount: number) => void;
  getTodayMeals: () => MealLog[];
  getTodayWorkouts: () => WorkoutLog[];
  getTodayCalories: () => number;
  getWeeklyWeights: () => WeightLog[];
}

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set, get) => ({
      userName: 'Tanusha',
      currentWeight: 64,
      targetWeight: 52,
      height: 158, // 5.2 ft
      age: 24,
      activityLevel: 'moderate',
      weightLogs: [
        { id: '1', date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 64.5 },
        { id: '2', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 64.2 },
        { id: '3', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 64 },
        { id: '4', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 63.8 },
        { id: '5', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 63.5 },
        { id: '6', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], weight: 63.2 },
      ],
      mealLogs: [],
      workoutLogs: [],
      waterIntake: 0,
      
      setUserProfile: (profile) => set(profile),
      
      addWeightLog: (weight) => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => ({
          weightLogs: [
            ...state.weightLogs.filter(log => log.date !== today),
            { id: Date.now().toString(), date: today, weight },
          ],
          currentWeight: weight,
        }));
      },
      
      addMealLog: (meal) => {
        set((state) => ({
          mealLogs: [...state.mealLogs, { ...meal, id: Date.now().toString() }],
        }));
      },
      
      removeMealLog: (id) => {
        set((state) => ({
          mealLogs: state.mealLogs.filter(log => log.id !== id),
        }));
      },
      
      addWorkoutLog: (workout) => {
        set((state) => ({
          workoutLogs: [...state.workoutLogs, { ...workout, id: Date.now().toString() }],
        }));
      },
      
      removeWorkoutLog: (id) => {
        set((state) => ({
          workoutLogs: state.workoutLogs.filter(log => log.id !== id),
        }));
      },
      
      updateWaterIntake: (amount) => {
        set({ waterIntake: amount });
      },
      
      getTodayMeals: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().mealLogs.filter(log => log.date === today);
      },
      
      getTodayWorkouts: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().workoutLogs.filter(log => log.date === today);
      },
      
      getTodayCalories: () => {
        return get().getTodayMeals().reduce((sum, meal) => sum + meal.calories, 0);
      },
      
      getWeeklyWeights: () => {
        const today = new Date();
        const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        return get().weightLogs.filter(log => new Date(log.date) >= sevenDaysAgo);
      },
    }),
    {
      name: 'pcos-tracker-storage',
    }
  )
);
