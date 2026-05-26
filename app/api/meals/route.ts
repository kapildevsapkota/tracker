import { NextRequest, NextResponse } from 'next/server';
import { addMealLog, getTodayMeals, deleteMealLog } from '@/lib/db-operations';

/**
 * GET /api/meals?userId=<id>
 * Fetch today's meals for user
 */
export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'userId parameter is required' },
        { status: 400 }
      );
    }

    const meals = await getTodayMeals(userId);

    return NextResponse.json(meals, { status: 200 });
  } catch (error) {
    console.error('[API] Error fetching meals:', error);
    return NextResponse.json(
      { error: 'Failed to fetch meals' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/meals
 * Add new meal log
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, date, mealType, foodName, calories, protein, carbs, fat } = body;

    if (!userId || !date || !mealType || !foodName || !calories) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const mealId = await addMealLog(userId, {
      date,
      mealType,
      foodName,
      calories,
      protein,
      carbs,
      fat,
      isVegetarian: true, // Default to vegetarian
    });

    return NextResponse.json(
      { mealId, message: 'Meal logged successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[API] Error adding meal:', error);
    return NextResponse.json(
      { error: 'Failed to add meal' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/meals?mealId=<id>
 * Delete meal log
 */
export async function DELETE(request: NextRequest) {
  try {
    const mealId = request.nextUrl.searchParams.get('mealId');

    if (!mealId) {
      return NextResponse.json(
        { error: 'mealId parameter is required' },
        { status: 400 }
      );
    }

    const result = await deleteMealLog(mealId);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Meal not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Meal deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[API] Error deleting meal:', error);
    return NextResponse.json(
      { error: 'Failed to delete meal' },
      { status: 500 }
    );
  }
}
