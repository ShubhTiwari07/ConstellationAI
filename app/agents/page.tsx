'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { useSimulation } from '@/hooks/use-simulation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import {
  Cpu,
  Fuel,
  Activity,
  Radio,
  Orbit,
  Network,
  Award,
  Play,
  Pause,
  RotateCcw,
  Search,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import type { AgentAction } from '@/types';

const actionColors: Record<AgentAction, string> = {
  'Maintain Orbit': 'text-cyan-400',
  'Adjust Altitude': 'text-amber-400',
  'Avoid Collision': 'text-red-400',
  'Transmit Data': 'text-green-400',
  'Relay Communication': 'text-blue-400',
  'Save Power': 'text-purple-400',
  'Emergency Mode': 'text-red-500',
};

export default function AgentsPage() {
  const { state, start, pause, reset } = useSimulation();
  const [search, setSearch] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const filteredAgents = useMemo(() => {
    return state.agents.filter((a) => {
      if (!search) return true;
      return (
        a.id.toLowerCase().includes(search.toLowerCase()) ||
        a.satelliteId.toLowerCase().includes(search.toLowerCase()) ||
        a.assignedOrbit.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [state.agents, search]);

  const selectedAgentData = selectedAgent
    ? state.agents.find((a) => a.id === selectedAgent)
    : null;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Multi-Agent <span className="gradient-text">Panel</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {state.agents.length} independent RL agents managing satellite decisions
            </p>
          </div>
          <div className="flex items-center gap-2">
            {state.config.running ? (
              <Button onClick={pause} size="sm" variant="outline" className="glass border-white/10">
                <Pause className="w-4 h-4 mr-1" /> Pause
              </Button>
            ) : (
              <Button onClick={start} size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                <Play className="w-4 h-4 mr-1" /> Start
              </Button>
            )}
            <Button onClick={reset} size="sm" variant="outline" className="glass border-white/10">
              <RotateCcw className="w-4 h-4 mr-1" /> Reset
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total Agents', value: state.agents.length, color: 'text-cyan-400', icon: Cpu },
            { label: 'Avg Reward', value: (state.agents.reduce((s, a) => s + a.reward, 0) / state.agents.length).toFixed(3), color: 'text-green-400', icon: Award },
            { label: 'Avg Exploration', value: (state.agents.reduce((s, a) => s + a.explorationRate, 0) / state.agents.length).toFixed(3), color: 'text-purple-400', icon: Activity },
            { label: 'Avg Fuel Usage', value: `${(state.agents.reduce((s, a) => s + a.fuelUsage, 0) / state.agents.length).toFixed(2)}kW`, color: 'text-amber-400', icon: Fuel },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="glass border-white/5 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <p className={`text-xl font-bold font-mono ${stat.color}`}>{stat.value}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search agents by ID, satellite, or orbit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-cyan-500/30"
          />
        </div>

        {/* Agent Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAgents.map((agent, i) => {
            const sat = state.satellites.find((s) => s.id === agent.satelliteId);
            const isPositive = agent.reward >= 0;
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.5) }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedAgent(agent.id)}
              >
                <Card className={`glass border-white/5 p-4 cursor-pointer transition-colors hover:border-cyan-500/20 ${
                  selectedAgent === agent.id ? 'border-cyan-500/30 bg-cyan-500/5' : ''
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                        <Cpu className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div>
                        <p className="font-mono font-bold text-sm">{agent.id}</p>
                        <p className="text-xs text-muted-foreground">{agent.satelliteId}</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-mono ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {agent.reward > 0 ? '+' : ''}{agent.reward.toFixed(3)}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Orbit className="w-3 h-3" /> Orbit
                      </span>
                      <span className="font-mono text-cyan-400">{agent.assignedOrbit}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Activity className="w-3 h-3" /> Action
                      </span>
                      <span className={`font-mono ${actionColors[agent.selectedAction]}`}>
                        {agent.selectedAction}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Search className="w-3 h-3" /> ε (explore)
                      </span>
                      <span className="font-mono text-purple-400">{agent.explorationRate.toFixed(3)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Fuel className="w-3 h-3" /> Fuel
                      </span>
                      <span className="font-mono text-amber-400">{sat?.fuel}%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Network className="w-3 h-3" /> Neighbors
                      </span>
                      <span className="font-mono">{agent.neighborSatellites.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Award className="w-3 h-3" /> Cumulative
                      </span>
                      <span className="font-mono text-green-400">{agent.cumulativeReward.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/5">
                    <p className="text-xs text-muted-foreground mb-1">Current State</p>
                    <p className="text-xs font-mono text-cyan-400/70 truncate">{agent.currentState}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Decision Log Modal */}
        {selectedAgentData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedAgent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-xl border border-cyan-500/20 p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto scrollbar-thin"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-lg font-bold font-mono">{selectedAgentData.id}</h2>
                  <Badge variant="outline" className="text-cyan-400 border-cyan-500/20">
                    {selectedAgentData.satelliteId}
                  </Badge>
                </div>
                <button onClick={() => setSelectedAgent(null)} className="text-muted-foreground hover:text-foreground">
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Assigned Orbit</p>
                  <p className="text-sm font-mono text-cyan-400">{selectedAgentData.assignedOrbit}</p>
                </div>
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Current Action</p>
                  <p className={`text-sm font-mono ${actionColors[selectedAgentData.selectedAction]}`}>
                    {selectedAgentData.selectedAction}
                  </p>
                </div>
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Exploration Rate</p>
                  <p className="text-sm font-mono text-purple-400">{selectedAgentData.explorationRate.toFixed(3)}</p>
                </div>
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Current Reward</p>
                  <p className={`text-sm font-mono ${selectedAgentData.reward >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {selectedAgentData.reward.toFixed(3)}
                  </p>
                </div>
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Cumulative Reward</p>
                  <p className="text-sm font-mono text-green-400">{selectedAgentData.cumulativeReward.toFixed(2)}</p>
                </div>
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Fuel Usage</p>
                  <p className="text-sm font-mono text-amber-400">{selectedAgentData.fuelUsage.toFixed(3)}kW</p>
                </div>
              </div>

              <div className="glass rounded-lg p-3 mb-4">
                <p className="text-xs text-muted-foreground mb-1">Current State</p>
                <p className="text-sm font-mono text-cyan-400/80">{selectedAgentData.currentState}</p>
              </div>

              {selectedAgentData.neighborSatellites.length > 0 && (
                <div className="glass rounded-lg p-3 mb-4">
                  <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                    <Network className="w-3 h-3" /> Neighbor Satellites
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgentData.neighborSatellites.map((n) => (
                      <Badge key={n} variant="outline" className="font-mono text-xs">
                        {n}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                  <Radio className="w-3 h-3" /> Decision Log
                </p>
                <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
                  {selectedAgentData.decisionLog.slice().reverse().map((log, i) => (
                    <div key={i} className="glass rounded-lg p-3 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-cyan-400">Step {log.step}</span>
                        <span className={`font-mono ${log.reward >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {log.reward > 0 ? '+' : ''}{log.reward.toFixed(3)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-mono ${actionColors[log.action]}`}>{log.action}</span>
                      </div>
                      <p className="text-muted-foreground">{log.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
