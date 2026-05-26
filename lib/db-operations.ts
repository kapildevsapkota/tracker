import { getDatabase } from './mongodb';
import { ObjectId } from 'mongodb';
import {
  UserDashboard,
  WeightLog,
  MealLog,
  WorkoutLog,
  WaterIntakeLog,
  VegetarianMeal,
  COLLECTIONS,
} from './models';

/**
 * USER OPERATIONS
 */

export async function createUser(userData: Omit<UserDashboard, '_id' | 'createdAt' | 'updatedAt'>) {
  const db = await getDatabase();
  const result = await db.collection(COLLECTIONS.USERS).insertOne({
    ...userData,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return result.insertedId;
}

export async function getUser(userId: string) {
  const db = await getDatabase();
  return db.collection(COLLECTIONS.USERS).findOne({
    _id: new ObjectId(userId),
  });
}

export async function updateUser(userId: string, updates: Partial<UserDashboard>) {
  const db = await getDatabase();
  return db.collection(COLLECTIONS.USERS).updateOne(
    { _id: new ObjectId(userId) },
    {
      $set: {
        ...updates,
        updatedAt: new Date(),
      },
    }
  );
}

/**
 * WEIGHT LOG OPERATIONS
 */

export async function addWeightLog(
  userId: string,
  weightData: Omit<WeightLog, '_id' | 'userId' | 'createdAt'>
) {
  const db = await getDatabase();
  const result = await db.collection(COLLECTIONS.WEIGHT_LOGS).insertOne({
    userId: new ObjectId(userId),
    ...weightData,
    createdAt: new Date(),
  });
  return result.insertedId;
}

export async function getWeightLogs(userId: string, limit = 30) {
  const db = await getDatabase();
  return db
    .collection(COLLECTIONS.WEIGHT_LOGS)
    .find({ userId: new ObjectId(userId) })
    .sort({ date: -1 })
    .limit(limit)
    .toArray();
}

export async function deleteWeightLog(logId: string) {
  const db = await getDatabase();
  return db.collection(COLLECTIONS.WEIGHT_LOGS).deleteOne({
    _id: new ObjectId(logId),
  });
}

/**
 * MEAL LOG OPERATIONS
 */

export async function addMealLog(userId: string, mealData: Omit<MealLog, '_id' | 'userId' | 'createdAt'>) {
  const db = await getDatabase();
  const result = await db.collection(COLLECTIONS.MEAL_LOGS).insertOne({
    userId: new ObjectId(userId),
    ...mealData,
    createdAt: new Date(),
  });
  return result.insertedId;
}

export async function getTodayMeals(userId: string) {
  const db = await getDatabase();
  const today = new Date().toISOString().split('T')[0];
  return db
    .collection(COLLECTIONS.MEAL_LOGS)
    .find({
      userId: new ObjectId(userId),
      date: today,
    })
    .toArray();
}

export async function deleteMealLog(logId: string) {
  const db = await getDatabase();
  return db.collection(COLLECTIONS.MEAL_LOGS).deleteOne({
    _id: new ObjectId(logId),
  });
}

/**
 * WORKOUT LOG OPERATIONS
 */

export async function addWorkoutLog(
  userId: string,
  workoutData: Omit<WorkoutLog, '_id' | 'userId' | 'createdAt'>
) {
  const db = await getDatabase();
  const result = await db.collection(COLLECTIONS.WORKOUT_LOGS).insertOne({
    userId: new ObjectId(userId),
    ...workoutData,
    createdAt: new Date(),
  });
  return result.insertedId;
}

export async function getTodayWorkouts(userId: string) {
  const db = await getDatabase();
  const today = new Date().toISOString().split('T')[0];
  return db
    .collection(COLLECTIONS.WORKOUT_LOGS)
    .find({
      userId: new ObjectId(userId),
      date: today,
    })
    .toArray();
}

export async function deleteWorkoutLog(logId: string) {
  const db = await getDatabase();
  return db.collection(COLLECTIONS.WORKOUT_LOGS).deleteOne({
    _id: new ObjectId(logId),
  });
}

/**
 * WATER INTAKE OPERATIONS
 */

export async function updateWaterIntake(
  userId: string,
  amount: number
) {
  const db = await getDatabase();
  const today = new Date().toISOString().split('T')[0];

  return db.collection(COLLECTIONS.WATER_INTAKE_LOGS).updateOne(
    {
      userId: new ObjectId(userId),
      date: today,
    },
    {
      $set: {
        userId: new ObjectId(userId),
        date: today,
        amount,
        createdAt: new Date(),
      },
    },
    { upsert: true }
  );
}

export async function getTodayWaterIntake(userId: string) {
  const db = await getDatabase();
  const today = new Date().toISOString().split('T')[0];
  return db.collection(COLLECTIONS.WATER_INTAKE_LOGS).findOne({
    userId: new ObjectId(userId),
    date: today,
  });
}

/**
 * VEGETARIAN MEALS OPERATIONS
 */

export async function getVegetarianMeals(mealType?: string) {
  const db = await getDatabase();
  const query = mealType ? { type: mealType } : {};
  return db
    .collection(COLLECTIONS.VEGETARIAN_MEALS)
    .find(query)
    .limit(20)
    .toArray();
}

export async function getPCOSFriendlyMeals() {
  const db = await getDatabase();
  return db
    .collection(COLLECTIONS.VEGETARIAN_MEALS)
    .find({ isPCOSFriendly: true })
    .limit(20)
    .toArray();
}

/**
 * Initialize Collections with Indexes
 */
export async function initializeCollections() {
  const db = await getDatabase();

  try {
    // Weight logs index
    await db.collection(COLLECTIONS.WEIGHT_LOGS).createIndex({ userId: 1, date: -1 });

    // Meal logs index
    await db.collection(COLLECTIONS.MEAL_LOGS).createIndex({ userId: 1, date: -1 });
    await db.collection(COLLECTIONS.MEAL_LOGS).createIndex({ userId: 1, mealType: 1 });

    // Workout logs index
    await db.collection(COLLECTIONS.WORKOUT_LOGS).createIndex({ userId: 1, date: -1 });

    // Water intake index
    await db.collection(COLLECTIONS.WATER_INTAKE_LOGS).createIndex({ userId: 1, date: -1 });

    // Vegetarian meals index
    await db.collection(COLLECTIONS.VEGETARIAN_MEALS).createIndex({ type: 1 });
    await db.collection(COLLECTIONS.VEGETARIAN_MEALS).createIndex({ isPCOSFriendly: 1 });

    console.log('[MongoDB] ✓ Collections initialized with indexes');
  } catch (error) {
    console.error('[MongoDB] ✗ Error initializing collections:', error);
  }
}
