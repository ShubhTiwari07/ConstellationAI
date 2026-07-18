'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { useSimulation } from '@/hooks/use-simulation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  FastForward,
  Gauge,
  Satellite,
  Sparkles,
  CloudSun,
  Fuel,
  Maximize2,
  Download,
  StepForward,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function SimulationPage() {
  const { state, start, pause, reset, updateConfig, setNumSatellites, stepOnce } = useSimulation();
  const { config, metrics, analyticsHistory, rewardHistory, trainingHistory } = state;

  const handleExport = () => {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `simulation-step-${config.step}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const chartData = analyticsHistory.slice(-50);
  const rewardData = rewardHistory.slice(-50);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              MARL <span className="gradient-text">Simulation</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Multi-Agent Reinforcement Learning training environment
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="glass px-3 py-1.5 rounded-lg">
              <span className="text-xs text-muted-foreground font-mono">STEP </span>
              <span className="text-sm font-mono text-cyan-400">{config.step}</span>
            </div>
            <div className="glass px-3 py-1.5 rounded-lg">
              <span className="text-xs text-muted-foreground font-mono">EP </span>
              <span className="text-sm font-mono text-purple-400">{config.episode}</span>
            </div>
            <Button onClick={handleExport} size="sm" variant="outline" className="glass border-white/10">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* Controls */}
        <Card className="glass border-white/5 p-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-cyan-400" />
                <h3 className="font-semibold text-sm">Playback Controls</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {config.running ? (
                  <Button onClick={pause} variant="outline" className="glass border-white/10">
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                ) : (
                  <Button onClick={start} className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    <Play className="w-4 h-4 mr-2" />
                    Start
                  </Button>
                )}
                <Button onClick={stepOnce} variant="outline" className="glass border-white/10">
                  <StepForward className="w-4 h-4 mr-2" />
                  Step
                </Button>
                <Button onClick={reset} variant="outline" className="glass border-white/10">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-muted-foreground flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-cyan-400" />
                    Simulation Speed
                  </label>
                  <span className="text-sm font-mono text-cyan-400">{config.speed}x</span>
                </div>
                <Slider
                  value={[config.speed]}
                  min={1}
                  max={20}
                  step={1}
                  onValueChange={(v) => updateConfig({ speed: v[0] })}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-muted-foreground flex items-center gap-2">
                    <Satellite className="w-4 h-4 text-cyan-400" />
                    Number of Satellites
                  </label>
                  <span className="text-sm font-mono text-cyan-400">{config.numSatellites}</span>
                </div>
                <Slider
                  value={[config.numSatellites]}
                  min={5}
                  max={40}
                  step={5}
                  onValueChange={(v) => setNumSatellites(v[0])}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <h3 className="font-semibold text-sm">Environment Toggles</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between glass rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-sm">Space Debris</span>
                  </div>
                  <Switch
                    checked={config.spaceDebris}
                    onCheckedChange={(v) => updateConfig({ spaceDebris: v })}
                  />
                </div>
                <div className="flex items-center justify-between glass rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <CloudSun className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">Weather Conditions</span>
                  </div>
                  <Switch
                    checked={config.weather}
                    onCheckedChange={(v) => updateConfig({ weather: v })}
                  />
                </div>
                <div className="flex items-center justify-between glass rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">Fuel Constraints</span>
                  </div>
                  <Switch
                    checked={config.fuelConstraints}
                    onCheckedChange={(v) => updateConfig({ fuelConstraints: v })}
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Live Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Avg Reward', value: metrics.averageReward.toFixed(3), color: 'text-cyan-400' },
            { label: 'Energy', value: `${metrics.energyConsumption}kW`, color: 'text-purple-400' },
            { label: 'Coverage', value: `${metrics.coverageEfficiency}%`, color: 'text-green-400' },
            { label: 'Latency', value: `${metrics.communicationLatency}ms`, color: 'text-amber-400' },
            { label: 'Collision Avoid', value: `${metrics.collisionAvoidance}%`, color: 'text-blue-400' },
            { label: 'Episode Reward', value: metrics.episodeReward.toFixed(1), color: 'text-pink-400' },
          ].map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="glass border-white/5 p-3">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {m.label}
                </p>
                <p className={`text-lg font-bold font-mono ${m.color}`}>{m.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-4">
          <Card className="glass border-white/5 p-5">
            <h3 className="font-semibold mb-4">Average Reward</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={rewardData}>
                <defs>
                  <linearGradient id="avgRewardGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(34,211,238,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="reward" stroke="#22d3ee" strokeWidth={2} fill="url(#avgRewardGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass border-white/5 p-5">
            <h3 className="font-semibold mb-4">Energy Consumption</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(167,139,250,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="energyUsage" stroke="#a78bfa" strokeWidth={2} fill="url(#energyGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass border-white/5 p-5">
            <h3 className="font-semibold mb-4">Coverage Efficiency</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="coverageGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(52,211,153,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="coverage" stroke="#34d399" strokeWidth={2} fill="url(#coverageGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass border-white/5 p-5">
            <h3 className="font-semibold mb-4">Communication Latency</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(245,158,11,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="latency" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass border-white/5 p-5">
            <h3 className="font-semibold mb-4">Collision Avoidance</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="collisionGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(59,130,246,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="collisionProbability" stroke="#3b82f6" strokeWidth={2} fill="url(#collisionGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass border-white/5 p-5">
            <h3 className="font-semibold mb-4">Episode Rewards (Training)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trainingHistory.slice(-50)}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="episode" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(236,72,153,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="reward" stroke="#ec4899" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
