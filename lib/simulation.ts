import type {
  Satellite,
  RLAgent,
  EnvironmentState,
  SimulationMetrics,
  DashboardStats,
  AnalyticsPoint,
  TrainingHistoryPoint,
  EventLogEntry,
  SimulationConfig,
  AgentAction,
  WeatherEvent,
  SolarStorm,
  DecisionLogEntry,
} from '@/types';
import { generateSatellites, generateGroundStations, ACTIONS } from './mock-data';

export { generateSatellites, generateGroundStations };

const ACTION_REASONS: Record<AgentAction, string[]> = {
  'Maintain Orbit': [
    'All systems nominal, holding position',
    'Optimal trajectory confirmed, no correction needed',
    'Stable orbit, fuel preservation priority',
  ],
  'Adjust Altitude': [
    'Compensating for atmospheric drag',
    'Repositioning to improve coverage gap',
    'Altitude correction to maintain formation',
  ],
  'Avoid Collision': [
    'Debris detected on current trajectory',
    'Neighbor satellite proximity threshold breached',
    'Executing evasive maneuver per collision protocol',
  ],
  'Transmit Data': [
    'Ground station in range, downlinking telemetry',
    'High-priority data queue detected',
    'Optimal communication window opened',
  ],
  'Relay Communication': [
    'Neighbor satellite requesting relay service',
    'Cross-link established for data forwarding',
    'Mesh network routing optimization',
  ],
  'Save Power': [
    'Battery below safe threshold',
    'Entering eclipse period, conserving energy',
    'Solar panel efficiency reduced',
  ],
  'Emergency Mode': [
    'Critical system failure detected',
    'Solar storm impact, switching to safe mode',
    'Communication blackout, autonomous survival',
  ],
};

function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function createInitialConfig(): SimulationConfig {
  return {
    running: false,
    speed: 1,
    numSatellites: 40,
    spaceDebris: true,
    weather: true,
    fuelConstraints: true,
    step: 0,
    episode: 1,
  };
}

export function createAgents(satellites: Satellite[]): RLAgent[] {
  return satellites.map((sat) => ({
    id: sat.agentId,
    satelliteId: sat.id,
    currentState: `Fuel:${sat.fuel}% Bat:${sat.battery}% Sig:${sat.signalStrength}dBm Alt:${sat.altitude}km`,
    selectedAction: sat.currentAction,
    reward: sat.rewardScore,
    cumulativeReward: sat.rewardScore,
    explorationRate: parseFloat(rand(0.05, 0.3).toFixed(3)),
    fuelUsage: parseFloat(rand(0.1, 2).toFixed(3)),
    assignedOrbit: sat.orbit,
    neighborSatellites: [],
    decisionLog: [
      {
        step: 0,
        action: sat.currentAction,
        reward: sat.rewardScore,
        reason: 'Initial state assessment',
        timestamp: Date.now(),
      },
    ],
    episode: 1,
    stepsAlive: 0,
  }));
}

export function createInitialEnvironment(): EnvironmentState {
  const weatherEvents: WeatherEvent[] = [];
  for (let i = 0; i < 5; i++) {
    weatherEvents.push({
      id: `WX-${i}`,
      type: pick(['Clear', 'Cloudy', 'Storm', 'Hurricane', 'Solar Flare'] as ('Clear' | 'Cloudy' | 'Storm' | 'Hurricane' | 'Solar Flare')[]),
      region: pick(['North Atlantic', 'Pacific', 'Indian Ocean', 'Antarctic', 'Sahara']),
      severity: parseFloat(rand(0, 1).toFixed(2)),
      lat: rand(-80, 80),
      lon: rand(-180, 180),
    });
  }

  return {
    earthRotation: 0,
    weatherConditions: weatherEvents,
    solarStorms: [],
    communicationDelay: Math.round(rand(20, 80)),
    spaceDebrisDensity: parseFloat(rand(0.1, 0.3).toFixed(3)),
    orbitalCongestion: parseFloat(rand(0.2, 0.4).toFixed(3)),
    groundStations: generateGroundStations(),
    timestamp: Date.now(),
  };
}

export function computeStatistics(satellites: Satellite[]): DashboardStats {
  const total = satellites.length;
  const active = satellites.filter((s) => s.health !== 'Offline').length;
  const offline = total - active;
  const coverage =
    satellites.reduce((sum, s) => sum + s.coverageContribution, 0) / total;
  const avgLatency = Math.round(
    satellites.reduce((sum, s) => sum + Math.abs(s.signalStrength), 0) / total
  );
  const avgFuel = Math.round(
    satellites.reduce((sum, s) => sum + s.fuel, 0) / total
  );
  const avgBattery = Math.round(
    satellites.reduce((sum, s) => sum + s.battery, 0) / total
  );
  const avgCollisionRisk =
    satellites.reduce((sum, s) => sum + s.collisionRisk, 0) / total;
  const successRate =
    satellites.filter((s) => s.health === 'Nominal').length / total;

  return {
    totalSatellites: total,
    activeSatellites: active,
    offlineSatellites: offline,
    coverage: parseFloat((coverage * 100).toFixed(1)),
    communicationLatency: avgLatency,
    fuelLevel: avgFuel,
    batteryHealth: avgBattery,
    collisionRisk: parseFloat((avgCollisionRisk * 100).toFixed(1)),
    missionSuccessRate: parseFloat((successRate * 100).toFixed(1)),
  };
}

export function computeMetrics(
  satellites: Satellite[],
  agents: RLAgent[],
  step: number,
  prevEpisodeReward: number
): SimulationMetrics {
  const avgReward =
    agents.reduce((sum, a) => sum + a.reward, 0) / agents.length;
  const energyConsumption = parseFloat(
    agents.reduce((sum, a) => sum + a.fuelUsage, 0).toFixed(2)
  );
  const coverage =
    satellites.reduce((sum, s) => sum + s.coverageContribution, 0) /
    satellites.length;
  const avgLatency = Math.round(
    satellites.reduce((sum, s) => sum + Math.abs(s.signalStrength), 0) /
      satellites.length
  );
  const collisionAvoidance = parseFloat(
    (1 -
      satellites.reduce((sum, s) => sum + s.collisionRisk, 0) /
        satellites.length
    ).toFixed(3)
  );
  const active = satellites.filter((s) => s.health !== 'Offline').length;

  return {
    step,
    averageReward: parseFloat(avgReward.toFixed(3)),
    energyConsumption,
    coverageEfficiency: parseFloat((coverage * 100).toFixed(1)),
    communicationLatency: avgLatency,
    collisionAvoidance: parseFloat((collisionAvoidance * 100).toFixed(1)),
    episodeReward: parseFloat(
      (prevEpisodeReward + avgReward).toFixed(3)
    ),
    totalCoverage: parseFloat((coverage * 100).toFixed(1)),
    activeSatellites: active,
    offlineSatellites: satellites.length - active,
  };
}

export function generateTrainingHistory(
  episodes: number = 100
): TrainingHistoryPoint[] {
  const history: TrainingHistoryPoint[] = [];
  let cumulativeReward = 0;
  for (let i = 1; i <= episodes; i++) {
    const improvement = Math.log(i + 1) * 0.5;
    const noise = rand(-0.2, 0.2);
    cumulativeReward += improvement + noise;
    history.push({
      episode: i,
      reward: parseFloat((cumulativeReward / i).toFixed(3)),
      loss: parseFloat((rand(0.001, 0.5) * Math.exp(-i / 30)).toFixed(3)),
      epsilon: parseFloat(Math.max(0.01, 0.3 * Math.exp(-i / 40)).toFixed(3)),
      steps: randInt(200, 1000),
    });
  }
  return history;
}

function randInt(min: number, max: number): number {
  return Math.floor(rand(min, max + 1));
}

export function stepSimulation(
  state: {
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
): typeof state {
  const { config, satellites, agents, environment, metrics } = state;
  const newStep = config.step + 1;

  // Update earth rotation
  const newEarthRotation = (environment.earthRotation + 1.5) % 360;

  // Randomly generate events
  const newEvents: EventLogEntry[] = [];
  const newWeatherEvents = [...environment.weatherConditions];
  const newSolarStorms: SolarStorm[] = [...environment.solarStorms];

  // Random solar storm
  if (config.weather && Math.random() < 0.02) {
    const storm: SolarStorm = {
      id: `SS-${newStep}`,
      intensity: parseFloat(rand(0.3, 1).toFixed(2)),
      startTime: newStep,
      duration: randInt(5, 15),
      affectedSatellites: satellites
        .filter(() => Math.random() < 0.3)
        .map((s) => s.id),
    };
    newSolarStorms.push(storm);
    newEvents.push({
      id: `EVT-${newStep}-storm`,
      step: newStep,
      type: 'critical',
      message: `Solar storm detected — intensity ${storm.intensity}, ${storm.affectedSatellites.length} satellites affected`,
      timestamp: Date.now(),
    });
  }

  // Random debris event
  if (config.spaceDebris && Math.random() < 0.03) {
    const sat = pick(satellites);
    newEvents.push({
      id: `EVT-${newStep}-debris`,
      step: newStep,
      type: 'warning',
      message: `Space debris proximity alert for ${sat.id}`,
      satelliteId: sat.id,
      timestamp: Date.now(),
    });
  }

  // Update satellites and agents
  const newSatellites: Satellite[] = [];
  const newAgents: RLAgent[] = [];

  for (let i = 0; i < satellites.length; i++) {
    const sat = satellites[i];
    const agent = agents[i];

    // Advance orbital angle
    const angleDelta = (sat.velocity / sat.orbitalRadius) * config.speed * 2;
    const newAngle = (sat.orbitalAngle + angleDelta) % 360;
    const angleRad = (newAngle * Math.PI) / 180;
    const incRad = (sat.inclination * Math.PI) / 180;
    const r = sat.orbitalRadius;
    const x = r * Math.cos(angleRad) * Math.cos(incRad);
    const y = r * Math.sin(angleRad) * Math.cos(incRad);
    const z = r * Math.sin(incRad);

    // RL agent chooses action
    const isExploring = Math.random() < agent.explorationRate;
    const newAction: AgentAction = isExploring
      ? pick(ACTIONS)
      : agent.selectedAction;

    // Compute reward
    let reward = 0;
    const reason = pick(ACTION_REASONS[newAction]);

    // Positive rewards
    if (newAction === 'Transmit Data' || newAction === 'Relay Communication') {
      reward += rand(0.1, 0.4);
    }
    if (newAction === 'Maintain Orbit') {
      reward += rand(0.05, 0.2);
    }
    if (newAction === 'Avoid Collision' && sat.collisionRisk > 0.3) {
      reward += rand(0.3, 0.6);
    }
    if (newAction === 'Save Power' && sat.battery < 30) {
      reward += rand(0.2, 0.4);
    }

    // Coverage contribution reward
    reward += sat.coverageContribution * 0.1;

    // Negative rewards
    if (config.fuelConstraints) {
      if (newAction === 'Adjust Altitude' || newAction === 'Avoid Collision') {
        reward -= rand(0.05, 0.15);
      }
    }
    if (sat.collisionRisk > 0.5 && newAction !== 'Avoid Collision') {
      reward -= rand(0.1, 0.3);
    }
    if (sat.battery < 20 && newAction !== 'Save Power') {
      reward -= rand(0.05, 0.2);
    }
    if (newAction === 'Emergency Mode') {
      reward -= rand(0.1, 0.25);
    }

    // Solar storm penalty
    const inStorm = newSolarStorms.some((ss) =>
      ss.affectedSatellites.includes(sat.id)
    );
    if (inStorm) {
      reward -= rand(0.1, 0.3);
    }

    reward = parseFloat(reward.toFixed(3));

    // Update fuel and battery
    let newFuel = sat.fuel;
    let newBattery = sat.battery;
    const fuelUsage =
      newAction === 'Adjust Altitude' || newAction === 'Avoid Collision'
        ? rand(0.5, 2)
        : rand(0.05, 0.3);

    if (config.fuelConstraints) {
      newFuel = clamp(newFuel - fuelUsage * 0.1, 0, 100);
    }
    // Battery drains and recharges
    const eclipse = Math.sin((newAngle * Math.PI) / 180) < 0;
    if (eclipse) {
      newBattery = clamp(newBattery - rand(0.3, 0.8), 0, 100);
    } else {
      newBattery = clamp(newBattery + rand(0.2, 0.6), 0, 100);
    }

    // Update collision risk
    let newCollisionRisk = clamp(
      sat.collisionRisk + rand(-0.05, 0.05),
      0,
      1
    );
    if (config.spaceDebris && Math.random() < 0.1) {
      newCollisionRisk = clamp(newCollisionRisk + rand(0, 0.15), 0, 1);
    }
    if (newAction === 'Avoid Collision') {
      newCollisionRisk = clamp(newCollisionRisk - rand(0.1, 0.3), 0, 1);
    }

    // Update health
    let newHealth = sat.health;
    if (newBattery < 5 || newFuel < 5) newHealth = 'Critical';
    else if (newCollisionRisk > 0.7) newHealth = 'Warning';
    else if (newBattery < 20 || newFuel < 20) newHealth = 'Warning';
    else if (newCollisionRisk < 0.3 && newBattery > 50 && newFuel > 30)
      newHealth = 'Nominal';

    // Update signal strength
    const newSignal = clamp(
      sat.signalStrength + rand(-5, 5),
      -100,
      -20
    );

    // Update coverage
    const newCoverage = clamp(
      sat.coverageContribution + rand(-0.05, 0.05),
      0.2,
      1
    );

    const newSat: Satellite = {
      ...sat,
      orbitalAngle: newAngle,
      position: {
        x: parseFloat(x.toFixed(4)),
        y: parseFloat(y.toFixed(4)),
        z: parseFloat(z.toFixed(4)),
      },
      fuel: parseFloat(newFuel.toFixed(1)),
      battery: parseFloat(newBattery.toFixed(1)),
      signalStrength: Math.round(newSignal),
      collisionRisk: parseFloat(newCollisionRisk.toFixed(3)),
      coverageContribution: parseFloat(newCoverage.toFixed(3)),
      health: newHealth,
      currentAction: newAction,
      rewardScore: reward,
      lastUpdated: Date.now(),
    };

    newSatellites.push(newSat);

    // Update agent
    const logEntry: DecisionLogEntry = {
      step: newStep,
      action: newAction,
      reward,
      reason,
      timestamp: Date.now(),
    };

    const newAgent: RLAgent = {
      ...agent,
      currentState: `Fuel:${newSat.fuel}% Bat:${newSat.battery}% Sig:${newSignal}dBm Alt:${newSat.altitude}km`,
      selectedAction: newAction,
      reward,
      cumulativeReward: parseFloat(
        (agent.cumulativeReward + reward).toFixed(3)
      ),
      explorationRate: parseFloat(
        Math.max(0.01, agent.explorationRate * 0.9995).toFixed(3)
      ),
      fuelUsage: parseFloat(fuelUsage.toFixed(3)),
      decisionLog: [...agent.decisionLog, logEntry].slice(-20),
      stepsAlive: agent.stepsAlive + 1,
    };
    newAgents.push(newAgent);
  }

  // Compute neighbors (satellites within proximity)
  for (let i = 0; i < newAgents.length; i++) {
    const sat = newSatellites[i];
    const neighbors: string[] = [];
    for (let j = 0; j < newSatellites.length; j++) {
      if (i === j) continue;
      const other = newSatellites[j];
      const dx = sat.position.x - other.position.x;
      const dy = sat.position.y - other.position.y;
      const dz = sat.position.z - other.position.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 0.3) neighbors.push(other.id);
    }
    newAgents[i].neighborSatellites = neighbors.slice(0, 5);
  }

  // Update environment
  const newEnvironment: EnvironmentState = {
    ...environment,
    earthRotation: newEarthRotation,
    weatherConditions: newWeatherEvents.map((w) =>
      Math.random() < 0.05
        ? { ...w, severity: clamp(w.severity + rand(-0.1, 0.1), 0, 1) }
        : w
    ),
    solarStorms: newSolarStorms
      .map((ss) => ({ ...ss, duration: ss.duration - 1 }))
      .filter((ss) => ss.duration > 0),
    communicationDelay: Math.round(
      clamp(environment.communicationDelay + rand(-5, 5), 10, 200)
    ),
    spaceDebrisDensity: parseFloat(
      clamp(
        environment.spaceDebrisDensity + rand(-0.02, 0.02),
        0.05,
        0.8
      ).toFixed(3)
    ),
    orbitalCongestion: parseFloat(
      clamp(
        environment.orbitalCongestion + rand(-0.02, 0.02),
        0.1,
        0.9
      ).toFixed(3)
    ),
    timestamp: Date.now(),
  };

  // Compute metrics
  const newMetrics = computeMetrics(
    newSatellites,
    newAgents,
    newStep,
    metrics.episodeReward
  );

  // Compute statistics
  const newStatistics = computeStatistics(newSatellites);

  // Analytics point
  const analyticsPoint: AnalyticsPoint = {
    step: newStep,
    coverage: newStatistics.coverage,
    missionSuccess: newStatistics.missionSuccessRate,
    satelliteAvailability: parseFloat(
      ((newStatistics.activeSatellites / newStatistics.totalSatellites) * 100).toFixed(1)
    ),
    energyUsage: newMetrics.energyConsumption,
    reward: newMetrics.averageReward,
    collisionProbability: newStatistics.collisionRisk,
    latency: newStatistics.communicationLatency,
    bandwidthUtilization: parseFloat(rand(40, 90).toFixed(1)),
  };

  const newAnalyticsHistory = [...state.analyticsHistory, analyticsPoint].slice(-200);
  const newRewardHistory = [
    ...state.rewardHistory,
    { step: newStep, reward: newMetrics.averageReward },
  ].slice(-200);

  // Check for episode end
  let newTrainingHistory = state.trainingHistory;
  let newEpisode = config.episode;
  if (newStep > 0 && newStep % 100 === 0) {
    newEpisode += 1;
    newTrainingHistory = [
      ...state.trainingHistory,
      {
        episode: newEpisode,
        reward: newMetrics.episodeReward / 100,
        loss: parseFloat(rand(0.01, 0.1).toFixed(4)),
        epsilon: newAgents[0]?.explorationRate ?? 0.01,
        steps: 100,
      },
    ].slice(-200);
    newEvents.push({
      id: `EVT-${newStep}-episode`,
      step: newStep,
      type: 'success',
      message: `Episode ${config.episode} completed — avg reward: ${(newMetrics.episodeReward / 100).toFixed(3)}`,
      timestamp: Date.now(),
    });
  }

  const newConfig: SimulationConfig = {
    ...config,
    step: newStep,
    episode: newEpisode,
  };

  // Random communication failure event
  if (Math.random() < 0.02) {
    const sat = pick(newSatellites);
    newEvents.push({
      id: `EVT-${newStep}-comm`,
      step: newStep,
      type: 'warning',
      message: `Communication failure detected for ${sat.id}`,
      satelliteId: sat.id,
      timestamp: Date.now(),
    });
  }

  const newEventLog = [...state.eventLog, ...newEvents].slice(-100);

  return {
    config: newConfig,
    satellites: newSatellites,
    agents: newAgents,
    environment: newEnvironment,
    metrics: newMetrics,
    statistics: newStatistics,
    analyticsHistory: newAnalyticsHistory,
    trainingHistory: newTrainingHistory,
    eventLog: newEventLog,
    rewardHistory: newRewardHistory,
  };
}

export function createInitialState() {
  const satellites = generateSatellites(40);
  const agents = createAgents(satellites);
  const environment = createInitialEnvironment();
  const statistics = computeStatistics(satellites);
  const metrics = computeMetrics(satellites, agents, 0, 0);
  const trainingHistory = generateTrainingHistory(100);

  return {
    config: createInitialConfig(),
    satellites,
    agents,
    environment,
    metrics,
    statistics,
    analyticsHistory: [] as AnalyticsPoint[],
    trainingHistory,
    eventLog: [] as EventLogEntry[],
    rewardHistory: [] as { step: number; reward: number }[],
  };
}
