import { NextResponse } from 'next/server';
import { createInitialEnvironment } from '@/lib/simulation';

export async function GET() {
  const environment = createInitialEnvironment();
  return NextResponse.json({
    environment,
    timestamp: Date.now(),
  });
}
