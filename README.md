# PCOS Weight Loss Tracker - Tanusha Dashboard

A modern, user-friendly, and fully responsive PCOS weight loss tracking dashboard built with Next.js 15, React, and Tailwind CSS. Perfect for monitoring daily progress with simple, intuitive tracking features.

## 🌟 Features

### 📈 Weight Tracking
- Add and track daily weight
- Visual weight progress chart (weekly view)
- BMI calculation and status
- Target weight monitoring
- Progress percentage tracking

### 🍽️ Food & Calorie Tracking
- Log meals by type (breakfast, lunch, snack, dinner)
- Track calories for each meal
- Daily calorie summary with progress bar
- PCOS-friendly meal suggestions
- Daily calorie target: 1800 cal (customizable)

### 💪 Workout & Activity Logging
- Log different workout types (walking, running, yoga, cycling, strength training, swimming)
- Automatic calorie burn estimation
- Workout streak tracking
- Daily activity summary
- Total duration monitoring

### 💧 Hydration Tracking
- Water intake logging
- Daily goal progress (3L default)
- Quick add buttons (+250ml, +500ml, +1L)
- Hydration tips for PCOS management

### ✨ Motivation & Analytics
- Daily motivational messages
- Progress percentage calculation
- PCOS-friendly tips and recommendations
- Nutrition, exercise, hydration, and lifestyle tips

### 📱 Responsive Design
- Mobile-first design
- Works perfectly on phones, tablets, and desktops
- Smooth animations with Framer Motion
- Beautiful gradient UI with pink and purple theme

### 💾 Local Data Storage
- All data saved locally using Zustand + localStorage
- No backend required
- Data persists across sessions
- Privacy-first approach

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open in browser
# Navigate to http://localhost:3000
```

### Project Structure

```
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main dashboard page
│   └── globals.css          # Global styles
├── components/
│   ├── DashboardCard.tsx    # Reusable card component with animations
│   ├── WeightTracker.tsx    # Weight tracking section
│   ├── FoodTracker.tsx      # Meal logging section
│   ├── WorkoutTracker.tsx   # Workout logging section
│   ├── WaterIntake.tsx      # Water intake tracking
│   ├── MotivationCard.tsx   # Daily motivation
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── store.ts            # Zustand store for state management
│   └── utils.ts            # Utility functions
└── package.json
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: Zustand with localStorage persistence
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Form Handling**: React Hook Form
- **Validation**: Zod

## 📊 Key Components

### WeightTracker
Displays current weight, target weight, BMI, and weekly progress chart.

### FoodTracker
Allows logging meals with calories, tracks daily intake against 1800 cal target.

### WorkoutTracker
Log workouts with automatic calorie burn calculation based on exercise type.

### WaterIntake
Quick water logging with preset buttons and daily goal tracking.

### MotivationCard
Displays daily motivation messages and progress percentage.

## 🎨 Design Features

- **Color Scheme**: Pink & Purple theme optimized for PCOS tracking
- **Animations**: Smooth transitions and card animations on load
- **Icons**: Emoji-based icons for better UX
- **Responsive**: Mobile-first design that adapts to all screen sizes
- **Accessibility**: Semantic HTML and proper ARIA labels

## 📝 User Profile (Default)

- **Name**: Tanusha
- **Age**: 24
- **Height**: 5.2 ft (158 cm)
- **Current Weight**: 64 kg
- **Target Weight**: 52 kg
- **Goal Weight Range**: 50-55 kg
- **Condition**: PCOS
- **Activity Level**: Moderate

You can edit these values in the dashboard or directly in the store.

## 🔄 State Management

Using Zustand with localStorage persistence:

```typescript
useDashboardStore() // Access all state and actions
addWeightLog(weight) // Add weight entry
addMealLog(meal) // Log a meal
addWorkoutLog(workout) // Log a workout
updateWaterIntake(amount) // Update water intake
```

## 📱 Responsive Breakpoints

- **Mobile**: Full stack layout, optimized for single column
- **Tablet**: Two-column grid for better space usage
- **Desktop**: Three-column grid with sidebar

## 🎯 PCOS-Friendly Recommendations

The dashboard includes evidence-based tips for PCOS management:

- **Nutrition**: Low glycemic foods, high protein, healthy fats
- **Exercise**: Low-impact activities, strength training
- **Hydration**: Consistent water intake throughout the day
- **Lifestyle**: Sleep, stress management, progress tracking

## 🚀 Deployment

Deploy to Vercel with one click:

```bash
# Build for production
pnpm build

# Deploy to Vercel
vercel deploy
```

## 💡 Future Enhancements

- PDF report generation
- Progress photo uploads
- AI-powered meal suggestions
- Progress notifications
- Dark/Light mode toggle
- Export data functionality
- Sync across devices

## 📄 License

MIT - Feel free to use and modify for personal use.

## 🎉 Tips for Success

1. **Track Consistently**: Log meals and weight daily for best results
2. **Set Realistic Goals**: Aim for 0.5-1 kg weight loss per week
3. **Stay Hydrated**: Use the water tracker to stay on top of hydration
4. **Mix Activities**: Combine cardio, strength, and flexibility exercises
5. **Focus on PCOS-Friendly Foods**: Use the tips provided in the dashboard
6. **Be Patient**: Progress takes time, celebrate small wins!

---

**Remember**: This is a tracking tool for personal use. Always consult with healthcare professionals for medical advice related to PCOS management.

Happy tracking! 💪✨
