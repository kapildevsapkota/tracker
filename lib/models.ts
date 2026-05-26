import { ObjectId } from 'mongodb';

/**
 * User Dashboard Schema
 * Stores all user-specific tracking data
 */
export interface UserDashboard {
  _id?: ObjectId;
  userName: string;
  age: number;
  height: number;
  currentWeight: number;
  targetWeight: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Weight Log Schema
 * Records daily weight entries
 */
export interface WeightLog {
  _id?: ObjectId;
  userId: ObjectId;
  date: string; // YYYY-MM-DD format
  weight: number;
  notes?: string;
  createdAt: Date;
}

/**
 * Meal Log Schema
 * Records all food intake
 */
export interface MealLog {
  _id?: ObjectId;
  userId: ObjectId;
  date: string; // YYYY-MM-DD format
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  foodName: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  isVegetarian: boolean;
  createdAt: Date;
}

/**
 * Workout Log Schema
 * Records all exercise activities
 */
export interface WorkoutLog {
  _id?: ObjectId;
  userId: ObjectId;
  date: string; // YYYY-MM-DD format
  exerciseType: string;
  duration: number; // in minutes
  caloriesBurned: number;
  intensity: 'light' | 'moderate' | 'intense';
  notes?: string;
  createdAt: Date;
}

/**
 * Water Intake Log Schema
 * Records daily hydration
 */
export interface WaterIntakeLog {
  _id?: ObjectId;
  userId: ObjectId;
  date: string; // YYYY-MM-DD format
  amount: number; // in liters
  createdAt: Date;
}

/**
 * Vegetarian Diet Plan Schema
 * Pre-defined vegetarian meal suggestions
 */
export interface VegetarianMeal {
  _id?: ObjectId;
  name: string;
  type: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  instructions?: string;
  isPCOSFriendly: boolean;
  servings: number;
  prepTime: number; // in minutes
  createdAt: Date;
}

/**
 * Motivation Message Schema
 * Daily motivational quotes and tips
 */
export interface MotivationMessage {
  _id?: ObjectId;
  message: string;
  category: 'motivation' | 'tip' | 'nutrition' | 'exercise' | 'health';
  createdAt: Date;
}

/**
 * Collection Names
 */
export const COLLECTIONS = {
  USERS: 'users',
  WEIGHT_LOGS: 'weight_logs',
  MEAL_LOGS: 'meal_logs',
  WORKOUT_LOGS: 'workout_logs',
  WATER_INTAKE_LOGS: 'water_intake_logs',
  VEGETARIAN_MEALS: 'vegetarian_meals',
  MOTIVATION_MESSAGES: 'motivation_messages',
} as const;

/**
 * Type for collection names
 */
export type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];
