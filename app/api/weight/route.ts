import { NextRequest, NextResponse } from 'next/server';
import { addWeightLog, getWeightLogs, deleteWeightLog } from '@/lib/db-operations';

/**
 * GET /api/weight?userId=<id>&limit=<number>
 * Fetch weight logs for user
 */
export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    const limit = parseInt(request.nextUrl.searchParams.get('limit') || '30');

    if (!userId) {
      return NextResponse.json(
        { error: 'userId parameter is required' },
        { status: 400 }
      );
    }

    const logs = await getWeightLogs(userId, limit);

    return NextResponse.json(logs, { status: 200 });
  } catch (error) {
    console.error('[API] Error fetching weight logs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weight logs' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/weight
 * Add new weight log
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, date, weight, notes } = body;

    if (!userId || !date || weight === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, date, weight' },
        { status: 400 }
      );
    }

    const logId = await addWeightLog(userId, {
      date,
      weight,
      notes,
    });

    return NextResponse.json(
      { logId, message: 'Weight logged successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('[API] Error adding weight log:', error);
    return NextResponse.json(
      { error: 'Failed to add weight log' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/weight?logId=<id>
 * Delete weight log
 */
export async function DELETE(request: NextRequest) {
  try {
    const logId = request.nextUrl.searchParams.get('logId');

    if (!logId) {
      return NextResponse.json(
        { error: 'logId parameter is required' },
        { status: 400 }
      );
    }

    const result = await deleteWeightLog(logId);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Weight log not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Weight log deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[API] Error deleting weight log:', error);
    return NextResponse.json(
      { error: 'Failed to delete weight log' },
      { status: 500 }
    );
  }
}
