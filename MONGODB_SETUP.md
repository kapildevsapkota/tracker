# MongoDB Integration Guide

## Overview

This guide explains how to set up MongoDB for your PCOS Weight Loss Tracker dashboard. MongoDB provides persistent cloud storage for all user data while the application also supports local storage as a fallback.

---

## Step 1: Create MongoDB Account

1. **Go to MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
2. **Sign Up** for a free account
3. **Create a Project**: Name it "PCOS-Tracker" or similar
4. **Create a Cluster**:
   - Choose "Free Tier" (M0) - Perfect for development
   - Select your region (closer to your users is better)
   - Click "Create Cluster"
   - Wait 2-5 minutes for the cluster to initialize

---

## Step 2: Create Database Credentials

1. **In MongoDB Atlas**, go to "Security" → "Database Access"
2. **Create a Database User**:
   - Username: `tanushadmin` (or your preferred username)
   - Password: Create a strong password
   - Built-in Role: `Atlas admin` (for development)
   - Click "Create Database User"

3. **Allow Network Access**:
   - Go to "Security" → "Network Access"
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

---

## Step 3: Get Connection String

1. **In MongoDB Atlas**, click "Clusters" → "Connect"
2. **Choose "Connect your application"**
3. **Copy the Connection String**:
   ```
   mongodb+srv://tanushadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. **Replace `<password>`** with your database user password

---

## Step 4: Configure Environment Variables

Add to your `.env.local` file (create if it doesn't exist):

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://tanushadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=pcos-tracker
```

**Important**: 
- Replace `YOUR_PASSWORD` with your actual database password
- Never commit `.env.local` to Git (it's in `.gitignore`)
- On Vercel, add these as Environment Variables in Project Settings

---

## Step 5: Initialize Database (First Time Only)

Run this command once to set up collections and indexes:

```bash
node scripts/init-mongodb.js
```

Or add this to your app's initialization:

```typescript
import { initializeCollections } from '@/lib/db-operations';

// Call once on app startup
await initializeCollections();
```

---

## Database Schema

### Collections Created

1. **users** - User profiles and settings
   - `userName`, `age`, `height`, `currentWeight`, `targetWeight`
   - Indexed by `_id`

2. **weight_logs** - Daily weight entries
   - `userId`, `date`, `weight`, `notes`
   - Indexed by `userId + date`

3. **meal_logs** - Food intake tracking
   - `userId`, `date`, `mealType`, `foodName`, `calories`, `isVegetarian`
   - Indexed by `userId + date`, `userId + mealType`

4. **workout_logs** - Exercise activity
   - `userId`, `date`, `exerciseType`, `duration`, `caloriesBurned`, `intensity`
   - Indexed by `userId + date`

5. **water_intake_logs** - Hydration tracking
   - `userId`, `date`, `amount`
   - Indexed by `userId + date`

6. **vegetarian_meals** - Pre-defined meals (optional)
   - `name`, `type`, `calories`, `protein`, `carbs`, `fat`, `isPCOSFriendly`
   - Indexed by `type`, `isPCOSFriendly`

7. **motivation_messages** - Daily motivation
   - `message`, `category`, `createdAt`

---

## API Endpoints

### Users

```bash
# Create user
POST /api/users
{
  "userName": "Tanusha",
  "age": 24,
  "height": 158,
  "currentWeight": 64,
  "targetWeight": 52
}

# Get user
GET /api/users?userId=<USER_ID>

# Update user
PATCH /api/users
{
  "userId": "<USER_ID>",
  "currentWeight": 63.5
}
```

### Meals

```bash
# Add meal
POST /api/meals
{
  "userId": "<USER_ID>",
  "date": "2024-05-25",
  "mealType": "breakfast",
  "foodName": "Oats with almond milk",
  "calories": 350,
  "protein": 12,
  "carbs": 45,
  "fat": 8
}

# Get today's meals
GET /api/meals?userId=<USER_ID>

# Delete meal
DELETE /api/meals?mealId=<MEAL_ID>
```

### Weight

```bash
# Add weight log
POST /api/weight
{
  "userId": "<USER_ID>",
  "date": "2024-05-25",
  "weight": 63.5,
  "notes": "Morning weight"
}

# Get weight logs
GET /api/weight?userId=<USER_ID>&limit=30

# Delete weight log
DELETE /api/weight?logId=<LOG_ID>
```

### Workouts

```bash
# Add workout
POST /api/workouts
{
  "userId": "<USER_ID>",
  "date": "2024-05-25",
  "exerciseType": "Yoga",
  "duration": 45,
  "caloriesBurned": 180,
  "intensity": "moderate"
}

# Get today's workouts
GET /api/workouts?userId=<USER_ID>

# Delete workout
DELETE /api/workouts?workoutId=<WORKOUT_ID>
```

---

## Vegetarian Diet Plan Database

### Common Vegetarian Ingredients

```javascript
// High-protein vegetarian foods (PCOS friendly)
const proteinSources = [
  { name: "Paneer", calories: 265, protein: 28, per: "100g" },
  { name: "Chickpeas (cooked)", calories: 134, protein: 8.9, per: "100g" },
  { name: "Lentils (red, cooked)", calories: 116, protein: 9, per: "100g" },
  { name: "Tofu", calories: 76, protein: 9, per: "100g" },
  { name: "Nuts (almonds)", calories: 579, protein: 21, per: "100g" },
  { name: "Seeds (pumpkin)", calories: 446, protein: 18.5, per: "100g" },
  { name: "Whey Protein Powder", calories: 120, protein: 25, per: "scoop" },
];

// Low-carb vegetables (PCOS friendly)
const vegetables = [
  "Spinach", "Broccoli", "Cauliflower", "Capsicum",
  "Zucchini", "Cucumber", "Green beans", "Cabbage"
];

// Whole grains (in moderation)
const wholeGrains = [
  "Oats", "Brown rice", "Quinoa", "Millet", "Ragi"
];
```

### Sample Vegetarian Meal Plans

**Breakfast Options** (300-400 cal):
- Paneer scramble with whole wheat toast
- Oats with berries and almonds
- Vegetable omelet with multigrain bread
- Upma with vegetables

**Lunch Options** (400-500 cal):
- Lentil dal with brown rice and vegetables
- Chickpea curry with roti and salad
- Vegetable stir-fry with quinoa
- Paneer tikka with whole wheat roti

**Snacks** (150-200 cal):
- Almonds and walnuts
- Roasted chickpeas
- Greek yogurt
- Cucumber slices with hummus
- Green apple

**Dinner Options** (300-400 cal):
- Vegetable soup with whole grain bread
- Tofu stir-fry with vegetables
- Moong sprouts salad with protein powder
- Baked sweet potato with kidney beans

---

## Troubleshooting

### Connection Issues

**Error: "MONGODB_URI is not defined"**
- Check `.env.local` file exists
- Verify `MONGODB_URI` environment variable is set
- On Vercel, add to Project Settings → Environment Variables

**Error: "Timeout connecting to MongoDB"**
- Check IP Whitelist in MongoDB Atlas (Network Access)
- Ensure "Allow Access from Anywhere" is enabled
- Verify connection string is correct

**Error: "Authentication failed"**
- Double-check database user password
- Ensure password is URL-encoded if it contains special characters
- Verify username in connection string

### Performance

**Slow Queries**
- Verify indexes are created (run `initializeCollections()`)
- Check MongoDB Atlas metrics for slow operations
- Consider upgrading cluster for high traffic

**Storage Issues**
- Free tier has 512MB limit
- Check storage usage in MongoDB Atlas
- Consider paid tier if needed

---

## Integration with Frontend

The app currently supports **dual mode**:

1. **Local Storage** (default): Data saved in browser
2. **MongoDB** (optional): Sync to cloud database

To enable MongoDB sync, update the Zustand store in `lib/store.ts`:

```typescript
// Add API calls alongside local storage updates
const addMealLog = async (meal) => {
  // Save to local storage first
  set((state) => ({
    meals: [...state.meals, meal]
  }));
  
  // Sync to MongoDB
  if (userId) {
    await fetch('/api/meals', {
      method: 'POST',
      body: JSON.stringify({
        userId,
        ...meal
      })
    });
  }
};
```

---

## Monitoring & Maintenance

### Regular Tasks

1. **Weekly**: Check MongoDB Atlas dashboard for storage usage
2. **Monthly**: Review slow query logs
3. **Quarterly**: Backup important data
4. **As needed**: Archive old tracking data (older than 6 months)

### Useful Queries (MongoDB Shell)

```javascript
// Count total meals
db.meal_logs.countDocuments()

// Find meals for specific user
db.meal_logs.find({ userId: ObjectId("...") })

// Get average daily calories
db.meal_logs.aggregate([
  { $group: { _id: "$date", totalCalories: { $sum: "$calories" } } }
])

// Find weight trends
db.weight_logs.find({ userId: ObjectId("...") }).sort({ date: -1 })
```

---

## Security Best Practices

1. ✓ Never commit `.env.local` to Git
2. ✓ Use strong database passwords (20+ characters)
3. ✓ IP Whitelist in MongoDB Atlas
4. ✓ Use read-only credentials for frontend (if possible)
5. ✓ Validate all input on backend
6. ✓ Use HTTPS for all API calls
7. ✓ Implement rate limiting on API endpoints
8. ✓ Regular security audits of database access

---

## Next Steps

1. ✓ Create MongoDB account and cluster
2. ✓ Get connection string and add to `.env.local`
3. ✓ Run `npm run dev`
4. ✓ Start tracking data (will save to both local storage and MongoDB)
5. ✓ Monitor MongoDB Atlas dashboard for data growth

---

## Support

For MongoDB help:
- MongoDB Docs: https://docs.mongodb.com
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Stack Overflow: Tag `mongodb`

For this app:
- Check the `lib/` folder for database operations
- Check `app/api/` for API endpoints
- Check `COMPONENT_STRUCTURE.md` for frontend integration

