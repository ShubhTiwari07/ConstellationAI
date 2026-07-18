import { NextResponse } from 'next/server';
import { generateSatellites, createAgents } from '@/lib/simulation';

export async function GET() {
  const satellites = generateSatellites(40);
  const agents = createAgents(satellites);
  return NextResponse.json({
    count: agents.length,
    agents,
    timestamp: Date.now(),
  });
}
