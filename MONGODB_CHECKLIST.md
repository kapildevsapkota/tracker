# MongoDB Setup Checklist

## MongoDB Atlas Account Setup

### Step 1: Create Account
- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Click "Sign Up"
- [ ] Fill in email, password, name
- [ ] Verify email address
- [ ] Accept terms and sign in

### Step 2: Create Project
- [ ] Click "New Project"
- [ ] Project name: `PCOS-Tracker`
- [ ] Add team member (optional)
- [ ] Click "Create Project"

### Step 3: Create Cluster
- [ ] Click "Build a Database"
- [ ] Choose "Free" tier (M0 - 512MB)
- [ ] Cloud Provider: Select your region
- [ ] Cluster name: `cluster0` or preferred name
- [ ] Click "Create Deployment"
- [ ] Wait 2-5 minutes for initialization
- [ ] When ready, click "Close"

## Database Configuration

### Step 4: Create Database User
- [ ] Go to "Security" tab → "Database Access"
- [ ] Click "Add New Database User"
- [ ] Username: `tanushadmin` (or your choice)
- [ ] Password: Generate strong password (copy it)
- [ ] Authentication Method: Password
- [ ] Database User Privileges: "Atlas admin"
- [ ] Click "Create Database User"
- [ ] **Copy and save username and password**

### Step 5: Configure IP Whitelist
- [ ] Go to "Security" tab → "Network Access"
- [ ] Click "Add IP Address"
- [ ] Option A: "Allow Access from Anywhere" → `0.0.0.0/0`
- [ ] Click "Confirm"
- [ ] ✓ You should see your IP in the whitelist

## Connection String

### Step 6: Get Connection String
- [ ] Go to "Deployment" tab → "Clusters"
- [ ] Click "Connect" button
- [ ] Choose "Connect your application"
- [ ] Driver: "Node.js"
- [ ] Version: Select latest
- [ ] Copy the connection string
- [ ] **Save connection string somewhere safe**

### Step 7: Prepare Connection String
The string should look like:
```
mongodb+srv://tanushadmin:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

- [ ] Replace `PASSWORD` with your actual password
- [ ] Verify cluster name is correct
- [ ] Keep connection string safe (don't share)

## Local Development Setup

### Step 8: Create .env.local File
- [ ] In project root directory, create file: `.env.local`
- [ ] Add these lines:
```env
MONGODB_URI=mongodb+srv://tanushadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=pcos-tracker
```
- [ ] Replace `YOUR_PASSWORD` with your actual password
- [ ] Replace cluster name if different from `cluster0`
- [ ] Save file (Ctrl+S or Cmd+S)

### Step 9: Verify .env.local Exists
- [ ] Check `.gitignore` file exists
- [ ] Verify `.env.local` is listed in `.gitignore`
- [ ] `.env.local` should NOT be committed to Git

### Step 10: Install MongoDB Driver
- [ ] Run: `pnpm install`
- [ ] Run: `pnpm add mongodb`
- [ ] Wait for installation to complete

## Testing

### Step 11: Start Development Server
- [ ] Run: `pnpm dev`
- [ ] Wait for "ready - started server on 0.0.0.0:3000"
- [ ] No error messages about MONGODB_URI

### Step 12: Test Create User Endpoint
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
- [ ] Response should include a `userId`
- [ ] Copy the `userId` for next tests
- [ ] Status code: 201 (Created)

### Step 13: Test Get User Endpoint
```bash
curl http://localhost:3000/api/users?userId=YOUR_USER_ID
```
- [ ] Response shows your user data
- [ ] All fields match what you entered
- [ ] Status code: 200 (OK)

### Step 14: Test Add Meal Endpoint
```bash
curl -X POST http://localhost:3000/api/meals \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "date": "2024-05-25",
    "mealType": "breakfast",
    "foodName": "Paneer with oats",
    "calories": 350
  }'
```
- [ ] Response includes a `mealId`
- [ ] Status code: 201 (Created)

### Step 15: Test Get Meals Endpoint
```bash
curl http://localhost:3000/api/meals?userId=YOUR_USER_ID
```
- [ ] Response is an array with your meal
- [ ] Meal data is correct
- [ ] Status code: 200 (OK)

### Step 16: Test Weight Endpoint
```bash
curl -X POST http://localhost:3000/api/weight \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "date": "2024-05-25",
    "weight": 63.5
  }'
```
- [ ] Response includes a `logId`
- [ ] Status code: 201 (Created)

### Step 17: Test Workout Endpoint
```bash
curl -X POST http://localhost:3000/api/workouts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "date": "2024-05-25",
    "exerciseType": "Yoga",
    "duration": 45,
    "caloriesBurned": 180,
    "intensity": "moderate"
  }'
```
- [ ] Response includes a `workoutId`
- [ ] Status code: 201 (Created)

## MongoDB Atlas Monitoring

### Step 18: Verify Data in MongoDB
- [ ] Open MongoDB Atlas in browser
- [ ] Go to "Deployment" → "Clusters"
- [ ] Click "Collections" or "Browse Collections"
- [ ] Verify collections created:
  - [ ] users
  - [ ] meal_logs
  - [ ] weight_logs
  - [ ] workout_logs
- [ ] Click on each collection to see your data

### Step 19: Check Database Size
- [ ] Go to "Deployment" → "Clusters"
- [ ] Check "Storage" showing your data size
- [ ] Should show some MB of data used
- [ ] Verify under 512MB (free tier limit)

## Production Deployment (Vercel)

### Step 20: Push to GitHub (if applicable)
- [ ] `git add .`
- [ ] `git commit -m "Add MongoDB integration"`
- [ ] `git push`

### Step 21: Deploy to Vercel
- [ ] Go to vercel.com (if project connected)
- [ ] Or import project from GitHub
- [ ] Wait for deployment to complete

### Step 22: Add Environment Variables to Vercel
- [ ] Go to Project Settings
- [ ] Click "Environment Variables"
- [ ] Add variable: `MONGODB_URI`
  - [ ] Value: Your connection string
  - [ ] Environments: Production, Preview, Development
- [ ] Add variable: `MONGODB_DB`
  - [ ] Value: `pcos-tracker`
- [ ] Click "Save"

### Step 23: Redeploy on Vercel
- [ ] Go to "Deployments"
- [ ] Click "Redeploy" on latest deployment
- [ ] Wait for build to complete
- [ ] Verify no errors

### Step 24: Test Production APIs
- [ ] Visit your Vercel deployment URL
- [ ] Open browser console (F12)
- [ ] Test API endpoints with fetch:
```javascript
// In browser console
const res = await fetch('/api/users');
const data = await res.json();
console.log(data);
```
- [ ] Should see successful responses

## Monitoring & Maintenance

### Step 25: Monitor MongoDB Atlas
- [ ] **Weekly**: Check storage usage < 512MB
- [ ] **Weekly**: Check no errors in logs
- [ ] **Monthly**: Review slow query logs
- [ ] **Quarterly**: Backup important data

### Step 26: Monitor Vercel
- [ ] **Weekly**: Check function logs for errors
- [ ] **Weekly**: Check API response times
- [ ] **Monthly**: Review analytics
- [ ] **As needed**: Check error tracking

## Documentation

### Step 27: Read Documentation
- [ ] Read `MONGODB_QUICKREF.md` (quick reference)
- [ ] Read `MONGODB_SETUP.md` (detailed setup)
- [ ] Read `MONGODB_INTEGRATION.md` (API docs)
- [ ] Keep `MONGODB_COMPLETE.md` for overview

## Troubleshooting

### If You Get Errors

**Error: "MONGODB_URI is not defined"**
- [ ] Check `.env.local` file exists
- [ ] Verify `MONGODB_URI=...` line is present
- [ ] No quotes around value
- [ ] Restart dev server: `Ctrl+C` then `pnpm dev`
- [ ] Check for typos in env var name

**Error: "Timeout connecting to MongoDB"**
- [ ] Check MongoDB Atlas IP whitelist
- [ ] Verify "Allow Anywhere" (0.0.0.0/0) is set
- [ ] Check internet connection
- [ ] Try from another device/network
- [ ] Check MongoDB cluster status

**Error: "Authentication failed"**
- [ ] Verify username in connection string
- [ ] Verify password is correct
- [ ] Check password doesn't have quotes
- [ ] Verify special characters are URL-encoded
- [ ] Re-check MongoDB database user settings

**Error: "Cannot find module 'mongodb'"**
- [ ] Run: `pnpm install`
- [ ] Run: `pnpm add mongodb`
- [ ] Delete `node_modules` and `.pnpm-lock.yaml`
- [ ] Run: `pnpm install` again

**No data appearing in MongoDB**
- [ ] Verify API endpoints return success (201/200)
- [ ] Check MongoDB Atlas for collections
- [ ] Click on collection to see documents
- [ ] Verify data is in correct database
- [ ] Check network tab in browser dev tools

## Success Criteria

You're ready when:
- [x] MongoDB Atlas account created
- [x] Cluster initialized and running
- [x] Database user created and verified
- [x] IP whitelist configured
- [x] Connection string obtained
- [x] `.env.local` created with MONGODB_URI
- [x] MongoDB driver installed
- [x] Dev server running without errors
- [x] All 4 API endpoints respond correctly
- [x] Data appears in MongoDB Atlas
- [x] Documentation read and understood

## Quick Reference

**Connection String Format:**
```
mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

**File Locations:**
- Connection config: `lib/mongodb.ts`
- Database operations: `lib/db-operations.ts`
- API routes: `app/api/*/route.ts`
- Environment: `.env.local`

**Start Development:**
```bash
pnpm dev
# Visit http://localhost:3000
```

**Test APIs:**
```bash
# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"userName":"Tanusha","age":24,"height":158,"currentWeight":64,"targetWeight":52}'
```

## Summary

You've successfully:
1. ✅ Created MongoDB Atlas account
2. ✅ Set up cloud database
3. ✅ Configured authentication
4. ✅ Got connection string
5. ✅ Added to local environment
6. ✅ Installed MongoDB driver
7. ✅ Tested all API endpoints
8. ✅ Verified data persistence
9. ✅ Deployed to production
10. ✅ Monitored & maintained

**You're all set! Start tracking! 💪**

