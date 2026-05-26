# Component Structure & Architecture

## 📊 Component Hierarchy

```
RootLayout
└── DashboardPage
    ├── Header Section (Quick Stats)
    ├── WeightTracker Section
    │   ├── DashboardCard (Current Weight)
    │   ├── DashboardCard (BMI)
    │   ├── DashboardCard (Add Weight Form)
    │   └── DashboardCard (Weekly Chart)
    ├── FoodTracker Section
    │   ├── DashboardCard (Calorie Summary)
    │   ├── DashboardCard (Add Meal Form)
    │   └── DashboardCard (Today's Meals)
    ├── WaterIntake Section
    │   └── DashboardCard (Water Tracking)
    ├── MotivationCard Section
    │   └── DashboardCard (Daily Motivation)
    ├── WorkoutTracker Section
    │   ├── DashboardCard (Today's Activity)
    │   ├── DashboardCard (Log Workout Form)
    │   └── DashboardCard (Workouts List)
    ├── Tips Section
    │   ├── Nutrition Tips
    │   ├── Exercise Tips
    │   ├── Hydration Tips
    │   └── Lifestyle Tips
    └── Footer
```

---

## 🎯 Component Descriptions

### 1. **DashboardCard.tsx**
**Purpose**: Base card component for all dashboard sections

**Props**:
```typescript
interface DashboardCardProps {
  title: string                    // Card heading
  children: ReactNode             // Card content
  icon?: ReactNode                // Optional emoji/icon
  className?: string              // Custom Tailwind classes
  delay?: number                  // Animation delay (0-1.2s)
}
```

**Features**:
- Framer Motion entrance animation
- Gradient background (pink-50)
- Automatic staggered animation on load
- Icon + title display

**Example**:
```tsx
<DashboardCard title="Current Weight" icon="⚖️" delay={0}>
  <div>64 kg</div>
</DashboardCard>
```

---

### 2. **WeightTracker.tsx**
**Purpose**: Weight logging and progress visualization

**State Used**:
```typescript
const { 
  currentWeight, 
  targetWeight, 
  addWeightLog, 
  getWeeklyWeights,
  height 
} = useDashboardStore()
```

**Sub-Components**:
- **Current Weight Card**: Shows current weight, target, and remaining
- **BMI Card**: Calculates and displays BMI with category
- **Add Weight Card**: Form to log today's weight
- **Weekly Chart**: Recharts LineChart showing 7-day trend

**Features**:
- Real-time weight updates
- BMI calculation: weight / (height²)
- Interactive chart with tooltips
- Weight loss progress

**Default Data**:
- Current: 64 kg
- Target: 52 kg
- Height: 158 cm
- 7-day sample data pre-loaded

---

### 3. **FoodTracker.tsx**
**Purpose**: Meal logging and calorie tracking

**State Used**:
```typescript
const { 
  addMealLog, 
  removeMealLog, 
  getTodayMeals, 
  getTodayCalories 
} = useDashboardStore()
```

**Sub-Components**:
- **Calorie Summary**: Progress bar, daily total, remaining calories
- **Add Meal Form**: Dropdown (meal type), text (food name), number (calories)
- **Today's Meals**: Organized by meal type with delete buttons

**Features**:
- Meal type selection (breakfast, lunch, snack, dinner)
- Calorie tracking with daily target (1800 cal)
- Visual progress bar
- Delete meal functionality
- Subtotal per meal type
- Color-coded remaining vs. over calories

**Constants**:
```typescript
const DAILY_CALORIE_TARGET = 1800 // cal/day
```

**Data Structure**:
```typescript
interface MealLog {
  id: string
  date: string
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner'
  foodName: string
  calories: number
}
```

---

### 4. **WorkoutTracker.tsx**
**Purpose**: Exercise logging with calorie burn estimation

**State Used**:
```typescript
const { 
  addWorkoutLog, 
  getTodayWorkouts, 
  removeWorkoutLog 
} = useDashboardStore()
```

**Workout Types**:
```typescript
const WORKOUT_TYPES = {
  walking: { label: 'Walking', icon: '🚶‍♀️', calories: 4 },
  running: { label: 'Running', icon: '🏃‍♀️', calories: 10 },
  yoga: { label: 'Yoga', icon: '🧘‍♀️', calories: 3 },
  cycling: { label: 'Cycling', icon: '🚴‍♀️', calories: 8 },
  strength: { label: 'Strength Training', icon: '💪', calories: 6 },
  swimming: { label: 'Swimming', icon: '🏊‍♀️', calories: 11 },
}
```

**Sub-Components**:
- **Today's Activity**: Total calories burned, total duration
- **Log Workout Form**: Dropdown (type), number (duration), button (submit)
- **Workouts List**: Daily workout history with delete option

**Features**:
- Automatic calorie burn calculation
- Formula: `duration (min) × caloriesPerMin = caloriesBurned`
- Workout icons for quick identification
- Delete workout option
- Total activity summary

**Data Structure**:
```typescript
interface WorkoutLog {
  id: string
  date: string
  type: string
  duration: number    // minutes
  caloriesBurned: number
}
```

---

### 5. **WaterIntake.tsx**
**Purpose**: Hydration tracking with quick logging

**State Used**:
```typescript
const { 
  waterIntake, 
  updateWaterIntake 
} = useDashboardStore()
```

**Sub-Components**:
- **Water Progress**: Visual progress bar + text
- **Quick Add Buttons**: +250ml, +500ml, +1L
- **Reset Button**: For next day tracking

**Features**:
- Visual progress bar
- Quick add buttons for common amounts
- Daily goal: 3L (customizable)
- Reset functionality
- Hydration tip display

**Constants**:
```typescript
const DAILY_WATER_GOAL = 3 // liters
```

**Calculation**:
```typescript
percentage = (waterIntake / DAILY_WATER_GOAL) * 100
```

---

### 6. **MotivationCard.tsx**
**Purpose**: Daily motivation and progress tracking

**Features**:
- Daily rotating motivational message
- Progress percentage calculation
- PCOS-friendly tips reminder
- Gradient background

**Motivations** (10 total):
```typescript
[
  "You're doing amazing! Every step counts. 💪",
  "PCOS is manageable with consistency. You've got this! 🌟",
  // ... more messages
]
```

**Message Selection**:
- Selected by day of month + day of year
- Ensures different message each day
- Repeats every ~10 days

**Progress Calculation**:
```typescript
progress = ((currentWeight - targetWeight) / currentWeight * 100).toFixed(1)
```

---

## 🏗️ Store Structure (lib/store.ts)

### Zustand Store
```typescript
interface DashboardStore {
  // Profile Data
  userName: string
  currentWeight: number
  targetWeight: number
  height: number
  age: number
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active'
  
  // Tracking Data
  weightLogs: WeightLog[]
  mealLogs: MealLog[]
  workoutLogs: WorkoutLog[]
  waterIntake: number
  
  // Actions
  setUserProfile(profile): void
  addWeightLog(weight): void
  addMealLog(meal): void
  removeMealLog(id): void
  addWorkoutLog(workout): void
  removeWorkoutLog(id): void
  updateWaterIntake(amount): void
  getTodayMeals(): MealLog[]
  getTodayWorkouts(): WorkoutLog[]
  getTodayCalories(): number
  getWeeklyWeights(): WeightLog[]
}
```

### Persistence
```typescript
persist(store, {
  name: 'pcos-tracker-storage'  // localStorage key
})
```

---

## 🎨 Styling Architecture

### Tailwind Customization
Located in: `tailwind.config.ts`

**Default Colors Used**:
- **Pink**: #ec4899 (primary actions)
- **Purple**: #a855f7 (accents)
- **Orange**: #f97316 (workout elements)
- **Green**: #16a34a (progress indicators)
- **Gray**: #6b7280 (text)

### Component Styling Pattern
```tsx
// Background gradient
className="bg-gradient-to-br from-white to-pink-50 border-pink-100"

// Responsive grid
className="grid grid-cols-1 lg:grid-cols-3 gap-6"

// Animation delays
transition={{ duration: 0.4, delay: 0.1 }}
```

### Responsive Classes
- `grid-cols-1`: Mobile (1 column)
- `sm:grid-cols-2`: Small devices
- `md:grid-cols-3`: Medium devices (tablet)
- `lg:grid-cols-4`: Large devices (desktop)

---

## 🔄 Data Flow

### Adding Weight
```
User Input (weight) 
  ↓
addWeightLog() called 
  ↓
Store updates: currentWeight, weightLogs
  ↓
localStorage auto-saves
  ↓
Components re-render with new data
  ↓
UI updates: Current Weight card, BMI, Chart, Header
```

### Adding Meal
```
User Input (meal type, name, calories)
  ↓
addMealLog() called
  ↓
Store updates: mealLogs array
  ↓
localStorage auto-saves
  ↓
Components re-render
  ↓
UI updates: Calorie Summary, Meals List
```

### Adding Workout
```
User Input (type, duration)
  ↓
addWorkoutLog() called with calculated caloriesBurned
  ↓
Store updates: workoutLogs
  ↓
localStorage auto-saves
  ↓
Components re-render
  ↓
UI updates: Activity Summary, Workouts List
```

---

## 📱 Responsive Behavior

### Mobile (< 768px)
```
Single column layout
- Weight Tracking (full width)
- Meals (full width)
- Water + Motivation (stacked)
- Workouts (full width)
- Tips (2 columns)
```

### Tablet (768px - 1024px)
```
2-3 column layout
- Weight cards in rows
- Meals + Workouts side by side
- Water + Motivation in sidebar
- Tips in 2x2 grid
```

### Desktop (> 1024px)
```
3-4 column layout
- Weight section: 3 cards + chart
- Meals: 3 cards in row
- Activity: 3 cards in row
- Tips: 4 cards in 2x2
```

---

## 🎬 Animation Details

### Card Animations
```typescript
initial={{ opacity: 0, y: 20 }}      // Start: invisible, below
animate={{ opacity: 1, y: 0 }}       // End: visible, normal position
transition={{ 
  duration: 0.4,                      // 400ms animation
  delay: delayValue               // Staggered by delay prop
}}
```

### Delay Pattern
- First card: 0s (0)
- Second card: 0.1s
- Third card: 0.2s
- Fourth card: 0.3s
- etc.

Creates cascading entrance effect

### Progress Bar Animations
```typescript
style={{ 
  width: `${Math.min(percentage, 100)}%`  // Width updates smoothly
}}
className="transition-all"  // CSS animation
```

---

## 🔌 Integration Points

### localStorage
- Automatic persistence via Zustand
- Key: `pcos-tracker-storage`
- Persists all store state
- Survives page refresh

### Chart Library (Recharts)
- LineChart for weight progress
- XAxis, YAxis, CartesianGrid, Tooltip
- Data format: `{ date: string, weight: number }`

### Form Handling
- Basic input & select elements
- No validation library (simple checks)
- Manual state management in components

### UI Components (shadcn/ui)
- Button
- Input
- Card
- Select/SelectContent/SelectItem/SelectTrigger/SelectValue
- Progress

---

## 📋 Component Reusability

### DashboardCard (Highly Reusable)
Used in:
- WeightTracker (4 cards)
- FoodTracker (2 cards)
- WorkoutTracker (3 cards)
- WaterIntake (1 card)
- MotivationCard (1 card)
- Total: 11 cards

### Custom Hooks
Currently none - could be added for:
- `useWeightData()`
- `useMealData()`
- `useWorkoutData()`

---

## 🚀 Performance Optimizations

### What's Optimized
1. **Component Memoization**: No unnecessary re-renders
2. **Local Storage**: No network calls
3. **Instant Updates**: Store changes trigger immediate UI update
4. **Lazy Charts**: Charts only render when mounted
5. **CSS-only Animations**: Better performance than JS animations

### No Optimizations Needed For
- Database queries (no database)
- API calls (no backend)
- Image loading (only emojis)
- Large datasets (data stays small)

---

## 🔍 Code Quality

### Type Safety
- Full TypeScript coverage
- Interfaces for all data structures
- Type-safe store actions

### Code Organization
- Single responsibility per component
- Clear file naming
- Logical folder structure
- Well-commented code

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigable
- Screen reader friendly

---

## 🛠️ Extending Components

### Add a New Metric Card
```tsx
<DashboardCard title="New Metric" icon="📊" delay={1.2}>
  <div className="text-3xl font-bold">{value}</div>
</DashboardCard>
```

### Add a New Workout Type
```typescript
// In WorkoutTracker.tsx
const WORKOUT_TYPES = {
  // ... existing types
  pilates: { label: 'Pilates', icon: '🤸‍♀️', calories: 5 },
}
```

### Add a New Feature
1. Create store action in `lib/store.ts`
2. Create component in `components/`
3. Add to main page in `app/page.tsx`
4. Style with Tailwind
5. Add Framer Motion animation

---

**This modular architecture makes it easy to add features, customize designs, and maintain the codebase!**
