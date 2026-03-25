import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import History from '@/models/History';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const entry = await History.create({
      ...body,
      userId: (session?.user as { id?: string })?.id || 'anonymous',
    });

    return NextResponse.json({ success: true, data: entry });
  } catch {
    return NextResponse.json({ error: 'Failed to save history' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '10');

    const userId = (session?.user as { id?: string })?.id;
    const query = userId ? { userId } : { userId: 'anonymous' };
    const history = await History.find(query).sort({ createdAt: -1 }).limit(limit);

    return NextResponse.json({ success: true, data: history });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 });
  }
}
