import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    status: 'started',
    message: 'Simulation started successfully',
    timestamp: Date.now(),
  });
}
