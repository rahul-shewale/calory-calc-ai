import { NextRequest, NextResponse } from 'next/server';
import { calculateAll } from '@/lib/calculations';
import { UserFormData } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body: UserFormData = await req.json();

    if (
      !body.age ||
      !body.gender ||
      !body.height ||
      !body.weight ||
      !body.activityLevel ||
      !body.goal
    ) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (body.age < 1 || body.age > 120) {
      return NextResponse.json({ error: 'Invalid age' }, { status: 400 });
    }
    if (body.height < 50 || body.height > 300) {
      return NextResponse.json({ error: 'Invalid height' }, { status: 400 });
    }
    if (body.weight < 10 || body.weight > 500) {
      return NextResponse.json({ error: 'Invalid weight' }, { status: 400 });
    }

    const results = calculateAll(body);
    return NextResponse.json({ success: true, data: results });
  } catch {
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 });
  }
}
