# MongoDB Integration - Complete Guide

## What's New

Your PCOS Tracker now has **complete MongoDB integration** with:

- ✅ Cloud database connection (MongoDB Atlas)
- ✅ 4 API endpoints for CRUD operations
- ✅ Database schema for all tracking data
- ✅ Connection pooling and error handling
- ✅ Index optimization for fast queries
- ✅ Dual storage (local + MongoDB)

---

## Quick Setup (5 minutes)

### 1. Create MongoDB Account

```bash
# Go to: https://www.mongodb.com/cloud/atlas
# Sign up for free → Create cluster → Get connection string
```

### 2. Add Environment Variable

Create or edit `.env.local`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=pcos-tracker
```

### 3. Start Using

```bash
pnpm dev
# MongoDB operations are now available via API routes
```

---

## File Structure

```
project/
├── lib/
│   ├── mongodb.ts              # Connection & pooling
│   ├── models.ts               # TypeScript interfaces
│   └── db-operations.ts        # CRUD operations
├── app/api/
│   ├── users/route.ts          # User endpoints
│   ├── meals/route.ts          # Meal endpoints
│   ├── weight/route.ts         # Weight endpoints
│   └── workouts/route.ts       # Workout endpoints
└── MONGODB_SETUP.md            # Full setup guide
```

---

## Core Files Explained

### 1. `lib/mongodb.ts`

**Purpose**: Manages MongoDB connection with connection pooling

**Key Features**:
- Global connection cache (avoids reconnecting)
- Automatic ping to verify connection
- Error handling and logging
- Connection pooling (min 2, max 10 connections)

**Usage**:
```typescript
import { getDatabase, getMongoClient } from '@/lib/mongodb';

// Get database instance
const db = await getDatabase();

// Or get client
const client = await getMongoClient();
```

### 2. `lib/models.ts`

**Purpose**: TypeScript interfaces for database documents

**Collections**:
```typescript
// Weight tracking
interface WeightLog {
  userId: ObjectId;
  date: string; // YYYY-MM-DD
  weight: number;
}

// Meal tracking
interface MealLog {
  userId: ObjectId;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  foodName: string;
  calories: number;
  isVegetarian: boolean;
}

// Workout tracking
interface WorkoutLog {
  userId: ObjectId;
  date: string;
  exerciseType: string;
  duration: number;
  caloriesBurned: number;
  intensity: 'light' | 'moderate' | 'intense';
}

// Water intake
interface WaterIntakeLog {
  userId: ObjectId;
  date: string;
  amount: number; // liters
}
```

### 3. `lib/db-operations.ts`

**Purpose**: All database CRUD operations

**Available Functions**:

#### User Operations
```typescript
// Create user
const userId = await createUser({
  userName: "Tanusha",
  age: 24,
  height: 158,
  currentWeight: 64,
  targetWeight: 52
});

// Get user
const user = await getUser(userId);

// Update user
await updateUser(userId, { currentWeight: 63.5 });
```

#### Weight Operations
```typescript
// Add weight log
const logId = await addWeightLog(userId, {
  date: "2024-05-25",
  weight: 63.5,
  notes: "Morning weight"
});

// Get weight logs (last 30)
const logs = await getWeightLogs(userId, 30);

// Delete weight log
await deleteWeightLog(logId);
```

#### Meal Operations
```typescript
// Add meal
const mealId = await addMealLog(userId, {
  date: "2024-05-25",
  mealType: "breakfast",
  foodName: "Paneer with oats",
  calories: 350,
  protein: 25,
  isVegetarian: true
});

// Get today's meals
const meals = await getTodayMeals(userId);

// Delete meal
await deleteMealLog(mealId);
```

#### Workout Operations
```typescript
// Add workout
const workoutId = await addWorkoutLog(userId, {
  date: "2024-05-25",
  exerciseType: "Yoga",
  duration: 45,
  caloriesBurned: 180,
  intensity: "moderate"
});

// Get today's workouts
const workouts = await getTodayWorkouts(userId);

// Delete workout
await deleteWorkoutLog(workoutId);
```

---

## API Endpoints

### Users

#### Create User
```bash
POST /api/users
Content-Type: application/json

{
  "userName": "Tanusha",
  "age": 24,
  "height": 158,
  "currentWeight": 64,
  "targetWeight": 52
}

# Response
{
  "userId": "507f1f77bcf86cd799439011",
  "message": "User created successfully"
}
```

#### Get User
```bash
GET /api/users?userId=507f1f77bcf86cd799439011

# Response
{
  "_id": "507f1f77bcf86cd799439011",
  "userName": "Tanusha",
  "age": 24,
  "height": 158,
  "currentWeight": 64,
  "targetWeight": 52,
  "createdAt": "2024-05-25T10:30:00Z",
  "updatedAt": "2024-05-25T10:30:00Z"
}
```

#### Update User
```bash
PATCH /api/users
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011",
  "currentWeight": 63.5
}
```

---

### Meals

#### Add Meal
```bash
POST /api/meals
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011",
  "date": "2024-05-25",
  "mealType": "breakfast",
  "foodName": "Paneer scramble with toast",
  "calories": 350,
  "protein": 25,
  "carbs": 35,
  "fat": 12
}

# Response
{
  "mealId": "507f1f77bcf86cd799439012",
  "message": "Meal logged successfully"
}
```

#### Get Today's Meals
```bash
GET /api/meals?userId=507f1f77bcf86cd799439011

# Response (Array)
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "date": "2024-05-25",
    "mealType": "breakfast",
    "foodName": "Paneer scramble",
    "calories": 350,
    "isVegetarian": true,
    "createdAt": "2024-05-25T08:00:00Z"
  }
]
```

#### Delete Meal
```bash
DELETE /api/meals?mealId=507f1f77bcf86cd799439012
```

---

### Weight

#### Add Weight Log
```bash
POST /api/weight
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011",
  "date": "2024-05-25",
  "weight": 63.5,
  "notes": "Morning weight"
}

# Response
{
  "logId": "507f1f77bcf86cd799439013",
  "message": "Weight logged successfully"
}
```

#### Get Weight Logs
```bash
GET /api/weight?userId=507f1f77bcf86cd799439011&limit=30

# Response (Array of last 30 entries)
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "date": "2024-05-25",
    "weight": 63.5,
    "notes": "Morning weight",
    "createdAt": "2024-05-25T06:00:00Z"
  }
]
```

---

### Workouts

#### Add Workout
```bash
POST /api/workouts
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011",
  "date": "2024-05-25",
  "exerciseType": "Yoga",
  "duration": 45,
  "caloriesBurned": 180,
  "intensity": "moderate",
  "notes": "Morning session"
}

# Response
{
  "workoutId": "507f1f77bcf86cd799439014",
  "message": "Workout logged successfully"
}
```

#### Get Today's Workouts
```bash
GET /api/workouts?userId=507f1f77bcf86cd799439011

# Response (Array)
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439011",
    "date": "2024-05-25",
    "exerciseType": "Yoga",
    "duration": 45,
    "caloriesBurned": 180,
    "intensity": "moderate",
    "createdAt": "2024-05-25T06:30:00Z"
  }
]
```

---

## Example Frontend Integration

### Using MongoDB with Fetch

```typescript
// Save meal to MongoDB
async function saveMeal(userId: string, meal: MealData) {
  try {
    const response = await fetch('/api/meals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        date: new Date().toISOString().split('T')[0],
        ...meal
      })
    });

    if (!response.ok) {
      throw new Error('Failed to save meal');
    }

    const data = await response.json();
    console.log('Meal saved:', data.mealId);
  } catch (error) {
    console.error('Error saving meal:', error);
  }
}

// Load today's meals from MongoDB
async function loadTodaysMeals(userId: string) {
  try {
    const response = await fetch(`/api/meals?userId=${userId}`);
    const meals = await response.json();
    console.log('Today meals:', meals);
    return meals;
  } catch (error) {
    console.error('Error loading meals:', error);
  }
}
```

### Updating Zustand Store

```typescript
// lib/store.ts - Add MongoDB sync
const addMealLog = async (meal: MealData) => {
  // 1. Save to local state first
  set((state) => ({
    meals: [...state.meals, { ...meal, id: Date.now().toString() }]
  }));

  // 2. Sync to MongoDB (if user exists)
  const userId = get().userId;
  if (userId) {
    try {
      const response = await fetch('/api/meals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          date: meal.date,
          mealType: meal.mealType,
          foodName: meal.foodName,
          calories: meal.calories
        })
      });

      if (!response.ok) {
        console.error('Failed to sync to MongoDB');
      }
    } catch (error) {
      console.error('MongoDB sync error:', error);
      // Data still saved locally, will retry later
    }
  }
};
```

---

## Vegetarian Diet Database

### Adding Vegetarian Meals to MongoDB

```bash
# Insert sample vegetarian meals
POST /api/meals/seed
{
  "meals": [
    {
      "name": "Paneer Tikka with Brown Rice",
      "type": "lunch",
      "calories": 450,
      "protein": 35,
      "carbs": 45,
      "fat": 12,
      "ingredients": ["paneer", "brown rice", "yogurt", "spices"],
      "isPCOSFriendly": true,
      "servings": 1,
      "prepTime": 30
    },
    {
      "name": "Lentil Dal with Vegetables",
      "type": "lunch",
      "calories": 380,
      "protein": 18,
      "carbs": 48,
      "fat": 8,
      "ingredients": ["red lentils", "spinach", "tomatoes", "onions"],
      "isPCOSFriendly": true,
      "servings": 1,
      "prepTime": 25
    }
  ]
}
```

### High-Protein Vegetarian Foods

```typescript
const vegetarianProteins = [
  // Legumes
  { name: "Chickpeas", protein: 9, calories: 134, serving: "100g cooked" },
  { name: "Lentils (red)", protein: 9, calories: 116, serving: "100g cooked" },
  { name: "Kidney Beans", protein: 9, calories: 127, serving: "100g cooked" },
  
  // Dairy
  { name: "Paneer", protein: 28, calories: 265, serving: "100g" },
  { name: "Greek Yogurt", protein: 10, calories: 60, serving: "100g" },
  { name: "Whey Protein", protein: 25, calories: 120, serving: "1 scoop" },
  
  // Nuts & Seeds
  { name: "Almonds", protein: 21, calories: 579, serving: "100g" },
  { name: "Pumpkin Seeds", protein: 18.5, calories: 446, serving: "100g" },
  
  // Soy
  { name: "Tofu", protein: 9, calories: 76, serving: "100g" },
  { name: "Tempeh", protein: 19, calories: 195, serving: "100g" }
];
```

---

## Environment Variables

Required for MongoDB:

```env
# .env.local
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=pcos-tracker
```

On Vercel:
1. Go to Project Settings → Environment Variables
2. Add `MONGODB_URI` and `MONGODB_DB`
3. Redeploy

---

## Testing API Endpoints

### Using cURL

```bash
# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "Tanusha",
    "age": 24,
    "height": 158,
    "currentWeight": 64,
    "targetWeight": 52
  }'

# Get user
curl http://localhost:3000/api/users?userId=<USER_ID>

# Add meal
curl -X POST http://localhost:3000/api/meals \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "<USER_ID>",
    "date": "2024-05-25",
    "mealType": "breakfast",
    "foodName": "Paneer with oats",
    "calories": 350
  }'
```

### Using Postman

1. Create a new collection "PCOS Tracker"
2. Add requests for each endpoint
3. Set environment variable `{{BASE_URL}}` = `http://localhost:3000`
4. Set variable `{{USER_ID}}` after creating user

---

## Monitoring & Logging

### View API Logs

```bash
# Terminal (development)
pnpm dev
# Look for [API] and [MongoDB] logs
```

### MongoDB Logs in Atlas

1. Go to MongoDB Atlas Dashboard
2. Click "Clusters" → "Logs"
3. View operations and performance metrics

---

## Troubleshooting

| Error | Solution |
|-------|----------|
| `MONGODB_URI is not defined` | Add to `.env.local` or Vercel settings |
| `Timeout connecting to MongoDB` | Check IP whitelist, enable "Allow Anywhere" |
| `Authentication failed` | Verify username/password in connection string |
| `Network timeout` | Check internet connection, MongoDB status |
| `Indexes not created` | Run `await initializeCollections()` |

---

## Next Steps

1. ✅ Set up MongoDB Atlas account
2. ✅ Add connection string to `.env.local`
3. ✅ Run `pnpm dev`
4. ✅ Test API endpoints with cURL or Postman
5. ✅ Update frontend to use MongoDB API
6. ✅ Deploy to Vercel with environment variables
7. ✅ Monitor MongoDB Atlas dashboard

---

## Resources

- **MongoDB Setup**: See `MONGODB_SETUP.md`
- **Component Structure**: See `COMPONENT_STRUCTURE.md`
- **API Reference**: See above in this file
- **MongoDB Docs**: https://docs.mongodb.com

