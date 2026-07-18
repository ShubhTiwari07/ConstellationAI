export type OrbitType = 'LEO' | 'MEO' | 'GEO' | 'Polar' | 'Sun-Synchronous';
export type HealthStatus = 'Nominal' | 'Warning' | 'Critical' | 'Offline';
export type AgentAction =
  | 'Maintain Orbit'
  | 'Adjust Altitude'
  | 'Avoid Collision'
  | 'Transmit Data'
  | 'Relay Communication'
  | 'Save Power'
  | 'Emergency Mode';

export interface Satellite {
  id: string;
  name: string;
  orbit: OrbitType;
  altitude: number; // km
  inclination: number; // degrees
  velocity: number; // km/s
  fuel: number; // %
  battery: number; // %
  signalStrength: number; // dBm
  health: HealthStatus;
  position: {
    x: number;
    y: number;
    z: number;
  };
  orbitalAngle: number; // degrees
  orbitalRadius: number; // relative units
  agentId: string;
  currentAction: AgentAction;
  rewardScore: number;
  collisionRisk: number; // 0-1
  coverageContribution: number; // 0-1
  lastUpdated: number;
}

export interface RLAgent {
  id: string;
  satelliteId: string;
  currentState: string;
  selectedAction: AgentAction;
  reward: number;
  cumulativeReward: number;
  explorationRate: number; // epsilon
  fuelUsage: number;
  assignedOrbit: OrbitType;
  neighborSatellites: string[];
  decisionLog: DecisionLogEntry[];
  episode: number;
  stepsAlive: number;
}

export interface DecisionLogEntry {
  step: number;
  action: AgentAction;
  reward: number;
  reason: string;
  timestamp: number;
}

export interface GroundStation {
  id: string;
  name: string;
  lat: number;
  lon: number;
  status: 'Active' | 'Standby' | 'Maintenance';
  linkedSatellites: string[];
}

export interface EnvironmentState {
  earthRotation: number; // degrees
  weatherConditions: WeatherEvent[];
  solarStorms: SolarStorm[];
  communicationDelay: number; // ms
  spaceDebrisDensity: number; // 0-1
  orbitalCongestion: number; // 0-1
  groundStations: GroundStation[];
  timestamp: number;
}

export interface WeatherEvent {
  id: string;
  type: 'Clear' | 'Cloudy' | 'Storm' | 'Hurricane' | 'Solar Flare';
  region: string;
  severity: number; // 0-1
  lat: number;
  lon: number;
}

export interface SolarStorm {
  id: string;
  intensity: number; // 0-1
  startTime: number;
  duration: number; // steps
  affectedSatellites: string[];
}

export interface SimulationMetrics {
  step: number;
  averageReward: number;
  energyConsumption: number;
  coverageEfficiency: number;
  communicationLatency: number;
  collisionAvoidance: number;
  episodeReward: number;
  totalCoverage: number;
  activeSatellites: number;
  offlineSatellites: number;
}

export interface SimulationConfig {
  running: boolean;
  speed: number;
  numSatellites: number;
  spaceDebris: boolean;
  weather: boolean;
  fuelConstraints: boolean;
  step: number;
  episode: number;
}

export interface DashboardStats {
  totalSatellites: number;
  activeSatellites: number;
  offlineSatellites: number;
  coverage: number;
  communicationLatency: number;
  fuelLevel: number;
  batteryHealth: number;
  collisionRisk: number;
  missionSuccessRate: number;
}

export interface AnalyticsPoint {
  step: number;
  coverage: number;
  missionSuccess: number;
  satelliteAvailability: number;
  energyUsage: number;
  reward: number;
  collisionProbability: number;
  latency: number;
  bandwidthUtilization: number;
}

export interface TrainingHistoryPoint {
  episode: number;
  reward: number;
  loss: number;
  epsilon: number;
  steps: number;
}

export interface EventLogEntry {
  id: string;
  step: number;
  type: 'info' | 'warning' | 'critical' | 'success';
  message: string;
  satelliteId?: string;
  timestamp: number;
}

export interface SimulationState {
  config: SimulationConfig;
  satellites: Satellite[];
  agents: RLAgent[];
  environment: EnvironmentState;
  metrics: SimulationMetrics;
  statistics: DashboardStats;
  analyticsHistory: AnalyticsPoint[];
  trainingHistory: TrainingHistoryPoint[];
  eventLog: EventLogEntry[];
  rewardHistory: { step: number; reward: number }[];
}
