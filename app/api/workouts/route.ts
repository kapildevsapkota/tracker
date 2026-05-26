import { NextRequest, NextResponse } from 'next/server';
import { addWorkoutLog, getTodayWorkouts, deleteWorkoutLog } from '@/lib/db-operations';

/**
 * GET /api/workouts?userId=<id>
 * Fetch today's workouts for user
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

    const workouts = await getTodayWorkouts(userId);

    return NextResponse.json(workouts, { status: 200 });
  } catch (error) {
    console.error('[API] Error fetching workouts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch workouts' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/workouts
 * Add new workout log
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, date, exerciseType, duration, caloriesBurned, intensity, notes } = body;

    if (!userId || !date || !exerciseType || !duration || caloriesBurned === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const workoutId = await addWorkoutLog(userId, {
      date,
      exerciseType,
      duration,
      caloriesBurned,
      intensity: intensity || 'moderate',
      notes,
    });

    return NextResponse.json(
      { workoutId, message: 'Workout logged successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[API] Error adding workout:', error);
    return NextResponse.json(
      { error: 'Failed to add workout' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/workouts?workoutId=<id>
 * Delete workout log
 */
export async function DELETE(request: NextRequest) {
  try {
    const workoutId = request.nextUrl.searchParams.get('workoutId');

    if (!workoutId) {
      return NextResponse.json(
        { error: 'workoutId parameter is required' },
        { status: 400 }
      );
    }

    const result = await deleteWorkoutLog(workoutId);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Workout not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Workout deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[API] Error deleting workout:', error);
    return NextResponse.json(
      { error: 'Failed to delete workout' },
      { status: 500 }
    );
  }
}
