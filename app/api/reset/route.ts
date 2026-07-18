import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    status: 'reset',
    message: 'Simulation reset to initial state',
    timestamp: Date.now(),
  });
}
