import { NextResponse } from 'next/server';
import { generateSatellites } from '@/lib/mock-data';

export async function GET() {
  const satellites = generateSatellites(40);
  return NextResponse.json({
    count: satellites.length,
    satellites,
    timestamp: Date.now(),
  });
}
