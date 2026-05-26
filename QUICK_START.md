# 🚀 Quick Start Guide - PCOS Weight Loss Tracker

## ⏱️ Get Running in 2 Minutes

### Step 1: Install Dependencies
```bash
pnpm install
```

### Step 2: Start the Dev Server
```bash
pnpm dev
```

### Step 3: Open Your Browser
Navigate to: **http://localhost:3000**

That's it! The dashboard will load with pre-populated data for Tanusha.

---

## 📝 First Steps

### 1. **Update Your Profile** (Optional)
- Edit `lib/store.ts` to change your name, weight, height, or target weight
- Look for the `useDashboardStore` function

### 2. **Log Today's Weight**
- Scroll to "📈 Weight Tracking" section
- Enter your weight in the "Add Today's Weight" card
- Click "Add Weight" - your weight will update instantly

### 3. **Track Your Meals**
- Go to "📊 Daily Tracking" section
- Select meal type (Breakfast, Lunch, Snack, Dinner)
- Enter food name and calories
- Click "Add Meal"
- Your calorie intake will update automatically

### 4. **Log Your Workout**
- Scroll to "💪 Activity & Workouts" section
- Select workout type from dropdown
- Enter duration in minutes
- Click "Log Workout" - calories burned calculated automatically

### 5. **Track Water Intake**
- Find "Water Intake" card
- Click buttons: +250ml, +500ml, or +1L
- Track progress toward 3L daily goal

---

## 🎯 Dashboard Features Overview

| Feature | Location | Purpose |
|---------|----------|---------|
| **Weight Tracker** | Top section | Monitor weight progress & BMI |
| **Food Tracker** | Middle left | Log meals and calories |
| **Water Intake** | Middle right | Track daily hydration |
| **Workout Logging** | Bottom | Track exercises & calories burned |
| **Motivation** | Middle right | Daily inspiration & progress % |
| **PCOS Tips** | Bottom section | Nutrition, exercise & lifestyle tips |

---

## 💾 About Your Data

✅ **All data is saved locally on your device**
- No internet connection needed after initial load
- Data persists even after closing browser
- Your privacy is protected - no server uploads

⚠️ **Clearing browser data will delete your history**
- Be careful when clearing cache/cookies
- Data is stored in localStorage

---

## 🎨 Customization

### Change Your Name
Edit line 44 in `lib/store.ts`:
```typescript
userName: 'Your Name', // Change to your name
```

### Change Target Weight
Edit line 47 in `lib/store.ts`:
```typescript
targetWeight: 52, // Change to your goal weight (kg)
```

### Change Daily Calorie Target
Edit line 12 in `components/FoodTracker.tsx`:
```typescript
const DAILY_CALORIE_TARGET = 1800; // Adjust as needed
```

### Change Daily Water Goal
Edit line 3 in `components/WaterIntake.tsx`:
```typescript
const DAILY_WATER_GOAL = 3; // liters
```

---

## 🐛 Troubleshooting

### Page not loading?
```bash
# Try clearing cache and restarting
pnpm dev
```

### Data not saving?
- Check browser console for errors (F12 → Console)
- Make sure localStorage is enabled in your browser
- Try in a different browser

### Want to reset all data?
Open browser Developer Tools (F12) and run:
```javascript
localStorage.removeItem('pcos-tracker-storage');
location.reload();
```

---

## 📱 Mobile Tips

✅ The dashboard works great on mobile!
- All features are responsive
- Touch-friendly buttons
- Mobile-optimized layouts

For best experience on mobile:
- Hold phone in portrait mode
- Use landscape for charts
- Tap buttons slowly for best accuracy

---

## 🚀 Deploy to Vercel (Optional)

Make your dashboard live for free:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Your app will be live at a unique URL!

---

## 📚 File Structure

```
components/
├── DashboardCard.tsx      # Base card component
├── WeightTracker.tsx      # Weight section
├── FoodTracker.tsx        # Meals section
├── WorkoutTracker.tsx     # Workouts section
├── WaterIntake.tsx        # Water tracking
└── MotivationCard.tsx     # Motivation display

lib/
└── store.ts               # All your data & state

app/
├── page.tsx               # Main dashboard
└── layout.tsx             # HTML structure
```

---

## 🎓 Key Metrics

### BMI Calculation
Based on: `weight (kg) / height (m)²`

### Calorie Target
Default: 1800 cal/day (PCOS-friendly)

### Calorie Burn by Workout
- Walking: 4 cal/min
- Running: 10 cal/min
- Yoga: 3 cal/min
- Cycling: 8 cal/min
- Strength Training: 6 cal/min
- Swimming: 11 cal/min

### Progress Percentage
Calculated as: `(Current Weight - Target Weight) / Current Weight × 100`

---

## 💡 Pro Tips

1. **Log immediately after eating** - You'll remember portions better
2. **Weigh yourself at the same time** - Morning after bathroom is best
3. **Use the water tracker** - PCOS-friendly hydration is crucial
4. **Review tips daily** - Learn PCOS-friendly nutrition
5. **Celebrate small wins** - Every 0.5kg is progress!

---

## ❓ Questions?

### "Can I edit past entries?"
Currently, you'd need to remove and re-add. Future version will allow editing.

### "Can I export my data?"
Refresh your page and right-click to save the charts. Data is in localStorage.

### "Does this require internet?"
No! Everything runs locally on your device.

### "Can I use on multiple devices?"
Currently, data is per-device. Future version will support cloud sync.

---

## 🎉 Ready to Track?

1. Start your server: `pnpm dev`
2. Open: http://localhost:3000
3. Log today's weight
4. Add your meals
5. Track your workouts
6. Stay consistent! 💪

**Good luck, Tanusha! You've got this! 🌟**
