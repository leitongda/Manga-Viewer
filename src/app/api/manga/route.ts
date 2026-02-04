import { NextResponse } from 'next/server';
import { getAllMangaSeries } from '@/app/lib/manga-utils';

export async function GET() {
  try {
    const series = await getAllMangaSeries();
    return NextResponse.json(series);
  } catch (error) {
    console.error('Error fetching manga series:', error);
    return NextResponse.json({ error: 'Failed to fetch manga series' }, { status: 500 });
  }
}
