import type {
  Satellite,
  OrbitType,
  HealthStatus,
  AgentAction,
} from '@/types';

const ORBIT_TYPES: OrbitType[] = ['LEO', 'MEO', 'GEO', 'Polar', 'Sun-Synchronous'];

const ORBIT_ALTITUDES: Record<OrbitType, [number, number]> = {
  LEO: [400, 1200],
  MEO: [2000, 8000],
  GEO: [35000, 36000],
  Polar: [700, 1000],
  'Sun-Synchronous': [600, 900],
};

const ACTIONS: AgentAction[] = [
  'Maintain Orbit',
  'Adjust Altitude',
  'Avoid Collision',
  'Transmit Data',
  'Relay Communication',
  'Save Power',
  'Emergency Mode',
];

function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function randInt(min: number, max: number): number {
  return Math.floor(rand(min, max + 1));
}

function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

export function generateSatellites(count: number): Satellite[] {
  const satellites: Satellite[] = [];
  for (let i = 0; i < count; i++) {
    const orbit = pick(ORBIT_TYPES);
    const [minAlt, maxAlt] = ORBIT_ALTITUDES[orbit];
    const altitude = rand(minAlt, maxAlt);
    const inclination = rand(0, 180);
    const orbitalAngle = rand(0, 360);
    const orbitalRadius = 1 + altitude / 20000;

    const fuel = rand(40, 100);
    const battery = rand(30, 100);
    const signal = rand(-90, -30);
    const healthRoll = Math.random();
    let health: HealthStatus = 'Nominal';
    if (healthRoll > 0.92) health = 'Offline';
    else if (healthRoll > 0.82) health = 'Critical';
    else if (healthRoll > 0.65) health = 'Warning';

    const angleRad = (orbitalAngle * Math.PI) / 180;
    const incRad = (inclination * Math.PI) / 180;
    const x = orbitalRadius * Math.cos(angleRad) * Math.cos(incRad);
    const y = orbitalRadius * Math.sin(angleRad) * Math.cos(incRad);
    const z = orbitalRadius * Math.sin(incRad);

    satellites.push({
      id: `SAT-${String(i + 1).padStart(3, '0')}`,
      name: `Constellation-${i + 1}`,
      orbit,
      altitude: Math.round(altitude),
      inclination: Math.round(inclination),
      velocity: parseFloat(rand(3.0, 7.8).toFixed(2)),
      fuel: Math.round(fuel),
      battery: Math.round(battery),
      signalStrength: Math.round(signal),
      health,
      position: {
        x: parseFloat(x.toFixed(4)),
        y: parseFloat(y.toFixed(4)),
        z: parseFloat(z.toFixed(4)),
      },
      orbitalAngle,
      orbitalRadius,
      agentId: `AGENT-${String(i + 1).padStart(3, '0')}`,
      currentAction: pick(ACTIONS),
      rewardScore: parseFloat(rand(-0.5, 1).toFixed(3)),
      collisionRisk: parseFloat(rand(0, 0.3).toFixed(3)),
      coverageContribution: parseFloat(rand(0.3, 1).toFixed(3)),
      lastUpdated: Date.now(),
    });
  }
  return satellites;
}

export function generateGroundStations(): Satellite[] extends never ? never : import('@/types').GroundStation[] {
  const stations = [
    { name: 'Goldstone, USA', lat: 35.4, lon: -116.9 },
    { name: 'Kourou, French Guiana', lat: 5.2, lon: -52.8 },
    { name: 'Svalbard, Norway', lat: 78.2, lon: 15.6 },
    { name: 'Troll, Antarctica', lat: -72.0, lon: 2.5 },
    { name: 'Maspalomas, Spain', lat: 27.9, lon: -15.6 },
    { name: 'Hawaii, USA', lat: 19.7, lon: -155.1 },
    { name: 'Dongara, Australia', lat: -29.2, lon: 114.9 },
    { name: 'Kiruna, Sweden', lat: 67.9, lon: 20.4 },
    { name: 'Santiago, Chile', lat: -33.1, lon: -70.7 },
    { name: 'Pretoria, South Africa', lat: -25.7, lon: 28.2 },
  ];
  return stations.map((s, i) => ({
    id: `GS-${String(i + 1).padStart(2, '0')}`,
    name: s.name,
    lat: s.lat,
    lon: s.lon,
    status: Math.random() > 0.15 ? 'Active' : pick(['Standby', 'Maintenance'] as ('Standby' | 'Maintenance')[]),
    linkedSatellites: [],
  }));
}

export { ACTIONS, ORBIT_TYPES };
