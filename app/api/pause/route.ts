import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    status: 'paused',
    message: 'Simulation paused',
    timestamp: Date.now(),
  });
}
