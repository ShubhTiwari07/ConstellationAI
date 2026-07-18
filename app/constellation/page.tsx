'use client';

import dynamic from 'next/dynamic';
import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useSimulation } from '@/hooks/use-simulation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Globe2,
  Fuel,
  Battery,
  Radio,
  Cpu,
  Activity,
  X,
  Satellite as SatelliteIcon,
  Zap,
  Orbit,
  Award,
} from 'lucide-react';
import type { Satellite, OrbitType, HealthStatus } from '@/types';

const Globe = dynamic(() => import('@/components/globe').then((m) => m.Globe), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
    </div>
  ),
});

const healthColors: Record<HealthStatus, string> = {
  Nominal: 'text-green-400 bg-green-500/10 border-green-500/20',
  Warning: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  Critical: 'text-red-400 bg-red-500/10 border-red-500/20',
  Offline: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
};

const orbitColors: Record<OrbitType, string> = {
  LEO: 'text-cyan-400',
  MEO: 'text-purple-400',
  GEO: 'text-amber-400',
  Polar: 'text-green-400',
  'Sun-Synchronous': 'text-pink-400',
};

export default function ConstellationPage() {
  const { state, start, pause, reset } = useSimulation();
  const [selectedSat, setSelectedSat] = useState<Satellite | null>(null);
  const [search, setSearch] = useState('');
  const [orbitFilter, setOrbitFilter] = useState<OrbitType | 'All'>('All');
  const [healthFilter, setHealthFilter] = useState<HealthStatus | 'All'>('All');

  const filteredSats = useMemo(() => {
    return state.satellites.filter((s) => {
      if (search && !s.id.toLowerCase().includes(search.toLowerCase()) && !s.name.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (orbitFilter !== 'All' && s.orbit !== orbitFilter) return false;
      if (healthFilter !== 'All' && s.health !== healthFilter) return false;
      return true;
    });
  }, [state.satellites, search, orbitFilter, healthFilter]);

  const selectedAgent = selectedSat
    ? state.agents.find((a) => a.satelliteId === selectedSat.id)
    : null;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Live <span className="gradient-text">Constellation</span> View
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Interactive 3D Earth with real-time satellite tracking
            </p>
          </div>
          <div className="flex items-center gap-2">
            {state.config.running ? (
              <Button onClick={pause} size="sm" variant="outline" className="glass border-white/10">
                Pause
              </Button>
            ) : (
              <Button onClick={start} size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                Start
              </Button>
            )}
            <Button onClick={reset} size="sm" variant="outline" className="glass border-white/10">
              Reset
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* 3D Globe */}
          <Card className="glass border-white/5 lg:col-span-2 overflow-hidden relative" style={{ height: '600px' }}>
            <Globe
              satellites={state.satellites}
              earthRotation={state.environment.earthRotation}
              onSatelliteClick={(sat) => setSelectedSat(sat)}
              selectedSatId={selectedSat?.id}
              height="600px"
              autoRotate={!selectedSat}
            />
            <div className="absolute top-4 left-4 glass px-3 py-2 rounded-lg flex items-center gap-2 pointer-events-none">
              <Globe2 className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono text-muted-foreground">
                {filteredSats.length} / {state.satellites.length} satellites
              </span>
            </div>
          </Card>

          {/* Side Panel */}
          <div className="space-y-4">
            {/* Search & Filters */}
            <Card className="glass border-white/5 p-4">
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search satellites..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-white/5 border-white/10 pl-9"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'LEO', 'MEO', 'GEO', 'Polar', 'Sun-Synchronous'] as const).map((o) => (
                    <button
                      key={o}
                      onClick={() => setOrbitFilter(o)}
                      className={`px-2 py-1 rounded text-xs font-mono transition-colors ${
                        orbitFilter === o
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                          : 'bg-white/5 text-muted-foreground border border-transparent hover:border-white/10'
                      }`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Nominal', 'Warning', 'Critical', 'Offline'] as const).map((h) => (
                    <button
                      key={h}
                      onClick={() => setHealthFilter(h)}
                      className={`px-2 py-1 rounded text-xs font-mono transition-colors ${
                        healthFilter === h
                          ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                          : 'bg-white/5 text-muted-foreground border border-transparent hover:border-white/10'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Satellite Details */}
            <AnimatePresence mode="wait">
              {selectedSat ? (
                <motion.div
                  key={selectedSat.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <Card className="glass border-cyan-500/20 p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <SatelliteIcon className="w-5 h-5 text-cyan-400" />
                        <div>
                          <h3 className="font-bold font-mono">{selectedSat.id}</h3>
                          <p className="text-xs text-muted-foreground">{selectedSat.name}</p>
                        </div>
                      </div>
                      <button onClick={() => setSelectedSat(null)}>
                        <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Orbit Type</span>
                        <span className={`text-sm font-mono ${orbitColors[selectedSat.orbit]}`}>
                          {selectedSat.orbit}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Health</span>
                        <Badge className={healthColors[selectedSat.health]} variant="outline">
                          {selectedSat.health}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Fuel className="w-3 h-3 text-cyan-400" />
                            <span className="text-xs text-muted-foreground">Fuel</span>
                          </div>
                          <span className="text-lg font-mono font-bold text-cyan-400">
                            {selectedSat.fuel}%
                          </span>
                        </div>
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Battery className="w-3 h-3 text-green-400" />
                            <span className="text-xs text-muted-foreground">Battery</span>
                          </div>
                          <span className="text-lg font-mono font-bold text-green-400">
                            {selectedSat.battery}%
                          </span>
                        </div>
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Radio className="w-3 h-3 text-purple-400" />
                            <span className="text-xs text-muted-foreground">Signal</span>
                          </div>
                          <span className="text-lg font-mono font-bold text-purple-400">
                            {selectedSat.signalStrength}dBm
                          </span>
                        </div>
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Zap className="w-3 h-3 text-amber-400" />
                            <span className="text-xs text-muted-foreground">Velocity</span>
                          </div>
                          <span className="text-lg font-mono font-bold text-amber-400">
                            {selectedSat.velocity}km/s
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-muted-foreground">Altitude</span>
                        <span className="text-sm font-mono">{selectedSat.altitude} km</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Inclination</span>
                        <span className="text-sm font-mono">{selectedSat.inclination}°</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Collision Risk</span>
                        <span className={`text-sm font-mono ${selectedSat.collisionRisk > 0.5 ? 'text-red-400' : 'text-green-400'}`}>
                          {(selectedSat.collisionRisk * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Coverage</span>
                        <span className="text-sm font-mono text-blue-400">
                          {(selectedSat.coverageContribution * 100).toFixed(1)}%
                        </span>
                      </div>

                      {selectedAgent && (
                        <>
                          <div className="border-t border-white/5 pt-3 space-y-2">
                            <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono">
                              <Cpu className="w-3 h-3" />
                              RL AGENT
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Agent ID</span>
                              <span className="text-sm font-mono">{selectedAgent.id}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Action</span>
                              <span className="text-sm font-mono text-cyan-400">{selectedSat.currentAction}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Reward</span>
                              <span className={`text-sm font-mono ${selectedSat.rewardScore >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {selectedSat.rewardScore.toFixed(3)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Exploration (ε)</span>
                              <span className="text-sm font-mono text-purple-400">
                                {selectedAgent.explorationRate.toFixed(3)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Cumulative</span>
                              <span className="text-sm font-mono text-amber-400">
                                {selectedAgent.cumulativeReward.toFixed(2)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Neighbors</span>
                              <span className="text-sm font-mono">
                                {selectedAgent.neighborSatellites.length}
                              </span>
                            </div>
                          </div>
                          {selectedAgent.decisionLog.length > 0 && (
                            <div className="border-t border-white/5 pt-3">
                              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono mb-2">
                                <Activity className="w-3 h-3" />
                                DECISION LOG
                              </div>
                              <div className="max-h-32 overflow-y-auto scrollbar-thin space-y-1.5">
                                {selectedAgent.decisionLog.slice(-5).reverse().map((log, i) => (
                                  <div key={i} className="text-xs glass rounded p-2">
                                    <div className="flex items-center justify-between mb-0.5">
                                      <span className="font-mono text-cyan-400">Step {log.step}</span>
                                      <span className={`font-mono ${log.reward >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                        {log.reward > 0 ? '+' : ''}{log.reward.toFixed(3)}
                                      </span>
                                    </div>
                                    <p className="text-muted-foreground">{log.reason}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <Card className="glass border-white/5 p-5">
                  <div className="text-center py-8">
                    <SatelliteIcon className="w-10 h-10 text-cyan-400/30 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Click a satellite on the globe to view details
                    </p>
                  </div>
                </Card>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Satellite List */}
        <Card className="glass border-white/5 p-4">
          <h3 className="font-semibold mb-3">Satellite Registry</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-64 overflow-y-auto scrollbar-thin">
            {filteredSats.map((sat) => (
              <button
                key={sat.id}
                onClick={() => setSelectedSat(sat)}
                className={`flex items-center justify-between p-2.5 rounded-lg glass border transition-colors text-left ${
                  selectedSat?.id === sat.id
                    ? 'border-cyan-500/30 bg-cyan-500/5'
                    : 'border-white/5 hover:border-white/10'
                }`}
              >
                <div>
                  <span className="text-xs font-mono font-bold">{sat.id}</span>
                  <span className={`text-xs ml-2 ${orbitColors[sat.orbit]}`}>{sat.orbit}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    sat.health === 'Nominal' ? 'bg-green-400' :
                    sat.health === 'Warning' ? 'bg-amber-400' :
                    sat.health === 'Critical' ? 'bg-red-400' : 'bg-slate-500'
                  }`} />
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
