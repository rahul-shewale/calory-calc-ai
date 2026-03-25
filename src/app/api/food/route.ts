/**
 * /api/food/route.ts  (Next.js App Router)
 * 
 * Queries your MongoDB Atlas "foods" collection.
 * Supports:
 *   ?q=chicken          → full-text search
 *   ?category=Breakfast → filter by category
 *   ?region=South+Indian → filter by region
 *   ?tag=vegan          → filter by tag
 *   ?maxCal=300         → max calories filter
 *   ?limit=20           → result limit (default 20)
 */

import { NextRequest, NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

// ─── Connection Cache (reuse across hot-reloads in dev) ────────────────────
let cachedClient: MongoClient | null = null;

async function getClient(): Promise<MongoClient> {
  if (cachedClient) return cachedClient;
  const uri = process.env.MONGODB_URI!;
  if (!uri) throw new Error('MONGODB_URI environment variable is not set');
  cachedClient = new MongoClient(uri);
  await cachedClient.connect();
  return cachedClient;
}

// ─── GET Handler ───────────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const q        = searchParams.get('q')?.trim()       || '';
    const category = searchParams.get('category')?.trim() || '';
    const region   = searchParams.get('region')?.trim()   || '';
    const tag      = searchParams.get('tag')?.trim()      || '';
    const maxCal   = searchParams.get('maxCal');
    const limit    = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

    // Build MongoDB filter
    const filter: Record<string, unknown> = {};

    if (q) {
      // Text search across label, tags, region
      filter.$or = [
        { label:    { $regex: q, $options: 'i' } },
        { tags:     { $elemMatch: { $regex: q, $options: 'i' } } },
        { region:   { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
      ];
    }

    if (category) filter.category = { $regex: category, $options: 'i' };
    if (region)   filter.region   = { $regex: region,   $options: 'i' };
    if (tag)      filter.tags     = { $elemMatch: { $regex: tag, $options: 'i' } };
    if (maxCal)   filter.calories = { $lte: parseInt(maxCal) };

    const client     = await getClient();
    const collection = client.db('nutrition_db').collection('foods');

    const foods = await collection
      .find(filter)
      .limit(limit)
      .sort({ label: 1 })
      .toArray();

    // Shape to match your existing FoodItem type
    const data = foods.map((f) => ({
      label:       f.label,
      calories:    f.calories,
      protein:     f.protein,
      carbs:       f.carbs,
      fat:         f.fat,
      fiber:       f.fiber ?? 0,
      servingSize: f.servingSize,
      category:    f.category,
      region:      f.region,
      tags:        f.tags ?? [],
    }));

    return NextResponse.json({ data, total: data.length });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[/api/food] Error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}