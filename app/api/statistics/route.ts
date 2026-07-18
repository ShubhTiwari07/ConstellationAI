import { NextResponse } from 'next/server';
import {
  generateSatellites,
  computeStatistics,
  computeMetrics,
  createAgents,
  generateTrainingHistory,
} from '@/lib/simulation';

export async function GET() {
  const satellites = generateSatellites(40);
  const agents = createAgents(satellites);
  const statistics = computeStatistics(satellites);
  const metrics = computeMetrics(satellites, agents, 0, 0);
  const trainingHistory = generateTrainingHistory(100);

  return NextResponse.json({
    statistics,
    metrics,
    trainingHistory,
    timestamp: Date.now(),
  });
}
