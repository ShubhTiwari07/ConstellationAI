'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type {
  SimulationState,
  SimulationConfig,
  Satellite,
  RLAgent,
  EnvironmentState,
  SimulationMetrics,
  DashboardStats,
  AnalyticsPoint,
  TrainingHistoryPoint,
  EventLogEntry,
} from '@/types';
import {
  createInitialState,
  stepSimulation,
  generateSatellites,
  createAgents,
  computeStatistics,
  computeMetrics,
} from '@/lib/simulation';

export function useSimulation() {
  const [state, setState] = useState<SimulationState>(() => {
    const initial = createInitialState();
    return {
      config: initial.config,
      satellites: initial.satellites,
      agents: initial.agents,
      environment: initial.environment,
      metrics: initial.metrics,
      statistics: initial.statistics,
      analyticsHistory: initial.analyticsHistory,
      trainingHistory: initial.trainingHistory,
      eventLog: initial.eventLog,
      rewardHistory: initial.rewardHistory,
    };
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    setState((prev) => stepSimulation(prev));
  }, []);

  useEffect(() => {
    if (state.config.running) {
      const intervalMs = Math.max(50, 1000 / state.config.speed);
      intervalRef.current = setInterval(tick, intervalMs);
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [state.config.running, state.config.speed, tick]);

  const start = useCallback(() => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, running: true },
    }));
  }, []);

  const pause = useCallback(() => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, running: false },
    }));
  }, []);

  const reset = useCallback(() => {
    setState(() => {
      const initial = createInitialState();
      return {
        config: { ...initial.config, running: false },
        satellites: initial.satellites,
        agents: initial.agents,
        environment: initial.environment,
        metrics: initial.metrics,
        statistics: initial.statistics,
        analyticsHistory: initial.analyticsHistory,
        trainingHistory: initial.trainingHistory,
        eventLog: initial.eventLog,
        rewardHistory: initial.rewardHistory,
      };
    });
  }, []);

  const updateConfig = useCallback((partial: Partial<SimulationConfig>) => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, ...partial },
    }));
  }, []);

  const setNumSatellites = useCallback((count: number) => {
    setState((prev) => {
      const satellites = generateSatellites(count);
      const agents = createAgents(satellites);
      const statistics = computeStatistics(satellites);
      const metrics = computeMetrics(satellites, agents, prev.config.step, prev.metrics.episodeReward);
      return {
        ...prev,
        config: { ...prev.config, numSatellites: count },
        satellites,
        agents,
        statistics,
        metrics,
      };
    });
  }, []);

  const stepOnce = useCallback(() => {
    setState((prev) => stepSimulation(prev));
  }, []);

  return {
    state,
    start,
    pause,
    reset,
    updateConfig,
    setNumSatellites,
    stepOnce,
  };
}
