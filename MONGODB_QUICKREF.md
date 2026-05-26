# MongoDB Quick Reference Card

## Connection String Format

```
mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/?retryWrites=true&w=majority
```

Replace:
- `USERNAME` → your database user
- `PASSWORD` → your password (URL-encode special chars: `@` → `%40`, `:` → `%3A`)
- `cluster` → your cluster name

---

## 1-Minute Setup

1. **Create MongoDB Account**: https://mongodb.com/cloud/atlas
2. **Create Cluster**: Choose free tier (M0)
3. **Create Database User**: Settings → Database Access
4. **Allow IP Access**: Security → Network Access → Allow Anywhere
5. **Get Connection String**: Cluster → Connect → Application
6. **Add to `.env.local`**:
   ```env
   MONGODB_URI=mongodb+srv://user:pass@cluster.xxx.mongodb.net/?retryWrites=true&w=majority
   MONGODB_DB=pcos-tracker
   ```
7. **Run**: `pnpm dev`

---

## API Endpoints Summary

### Users
```
POST   /api/users              → Create user
GET    /api/users?userId=ID    → Get user
PATCH  /api/users              → Update user
```

### Meals
```
POST   /api/meals              → Add meal
GET    /api/meals?userId=ID    → Get today's meals
DELETE /api/meals?mealId=ID    → Delete meal
```

### Weight
```
POST   /api/weight             → Add weight log
GET    /api/weight?userId=ID   → Get weight logs
DELETE /api/weight?logId=ID    → Delete weight log
```

### Workouts
```
POST   /api/workouts           → Add workout
GET    /api/workouts?userId=ID → Get today's workouts
DELETE /api/workouts?workoutId=ID → Delete workout
```

---

## Common Requests

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "Tanusha",
    "age": 24,
    "height": 158,
    "currentWeight": 64,
    "targetWeight": 52
  }'
```

### Add Meal
```bash
curl -X POST http://localhost:3000/api/meals \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "date": "2024-05-25",
    "mealType": "breakfast",
    "foodName": "Paneer with oats",
    "calories": 350,
    "protein": 25
  }'
```

### Add Weight
```bash
curl -X POST http://localhost:3000/api/weight \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "date": "2024-05-25",
    "weight": 63.5
  }'
```

### Add Workout
```bash
curl -X POST http://localhost:3000/api/workouts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "date": "2024-05-25",
    "exerciseType": "Yoga",
    "duration": 45,
    "caloriesBurned": 180,
    "intensity": "moderate"
  }'
```

---

## Database Collections

| Collection | Purpose | Key Fields |
|-----------|---------|-----------|
| users | User profiles | userName, age, height, currentWeight, targetWeight |
| weight_logs | Daily weight | userId, date, weight |
| meal_logs | Food intake | userId, date, mealType, foodName, calories |
| workout_logs | Exercise | userId, date, exerciseType, duration, caloriesBurned |
| water_intake_logs | Hydration | userId, date, amount |
| vegetarian_meals | Meal database | name, type, calories, isPCOSFriendly |
| motivation_messages | Daily quotes | message, category |

---

## File Locations

| File | Purpose |
|------|---------|
| `lib/mongodb.ts` | Connection pooling |
| `lib/models.ts` | TypeScript interfaces |
| `lib/db-operations.ts` | CRUD functions |
| `app/api/users/route.ts` | User endpoints |
| `app/api/meals/route.ts` | Meal endpoints |
| `app/api/weight/route.ts` | Weight endpoints |
| `app/api/workouts/route.ts` | Workout endpoints |

---

## Environment Variables

```env
# Required
MONGODB_URI=mongodb+srv://user:pass@cluster.xxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=pcos-tracker

# Optional
NODE_ENV=development
```

### On Vercel

1. Project Settings → Environment Variables
2. Add `MONGODB_URI` and `MONGODB_DB`
3. Redeploy

---

## Functions in db-operations.ts

```typescript
// Users
createUser(userData) → userId
getUser(userId) → user object
updateUser(userId, updates) → result

// Weight
addWeightLog(userId, data) → logId
getWeightLogs(userId, limit) → array
deleteWeightLog(logId) → result

// Meals
addMealLog(userId, data) → mealId
getTodayMeals(userId) → array
deleteMealLog(mealId) → result

// Workouts
addWorkoutLog(userId, data) → workoutId
getTodayWorkouts(userId) → array
deleteWorkoutLog(workoutId) → result

// Water
updateWaterIntake(userId, amount) → result
getTodayWaterIntake(userId) → log object

// Setup
initializeCollections() → creates indexes
```

---

## TypeScript Interfaces

```typescript
// User
{
  userName: string
  age: number
  height: number
  currentWeight: number
  targetWeight: number
}

// Weight Log
{
  userId: ObjectId
  date: string           // "2024-05-25"
  weight: number
  notes?: string
}

// Meal Log
{
  userId: ObjectId
  date: string
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner'
  foodName: string
  calories: number
  protein?: number
  carbs?: number
  fat?: number
  isVegetarian: boolean
}

// Workout Log
{
  userId: ObjectId
  date: string
  exerciseType: string
  duration: number       // minutes
  caloriesBurned: number
  intensity: 'light' | 'moderate' | 'intense'
  notes?: string
}

// Water Intake
{
  userId: ObjectId
  date: string
  amount: number         // liters
}
```

---

## Vegetarian Foods Reference

### High-Protein (PCOS Friendly)
- Paneer: 28g protein, 265 cal per 100g
- Chickpeas: 9g protein, 134 cal per 100g
- Red Lentils: 9g protein, 116 cal per 100g
- Tofu: 9g protein, 76 cal per 100g
- Greek Yogurt: 10g protein, 60 cal per 100g
- Almonds: 21g protein, 579 cal per 100g
- Whey Protein: 25g protein, 120 cal per scoop

### Low-Carb Vegetables
- Spinach, Broccoli, Cauliflower
- Zucchini, Cucumber, Capsicum
- Green Beans, Cabbage, Asparagus

### Whole Grains (Moderate)
- Oats, Brown Rice, Quinoa
- Millet, Ragi (Finger Millet)

### Healthy Fats
- Olive Oil, Coconut Oil
- Nuts & Seeds
- Avocado

---

## Troubleshooting Checklist

- [ ] MongoDB account created at mongodb.com/cloud/atlas
- [ ] Cluster created (free tier M0)
- [ ] Database user created with strong password
- [ ] IP whitelist set to "Allow Anywhere"
- [ ] Connection string copied correctly
- [ ] `.env.local` file created with MONGODB_URI
- [ ] `pnpm install` run to install mongodb package
- [ ] `pnpm dev` running without errors
- [ ] API endpoints accessible at localhost:3000/api/*

---

## Common Errors & Fixes

**"MONGODB_URI is not defined"**
→ Add to `.env.local` and restart dev server

**"Timeout connecting"**
→ Check IP whitelist in MongoDB Atlas

**"Authentication failed"**
→ Verify username/password in connection string

**"Cannot find module 'mongodb'"**
→ Run `pnpm add mongodb`

**"Indexes not created"**
→ Call `await initializeCollections()` at app startup

---

## Next Steps

1. Read `MONGODB_SETUP.md` for detailed setup
2. Read `MONGODB_INTEGRATION.md` for API details
3. Test endpoints with provided cURL commands
4. Update frontend to call MongoDB APIs
5. Deploy to Vercel with env variables

---

## Resources

- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- MongoDB Docs: https://docs.mongodb.com
- Connection String: https://docs.mongodb.com/manual/reference/connection-string/
- Node.js Driver: https://www.npmjs.com/package/mongodb

