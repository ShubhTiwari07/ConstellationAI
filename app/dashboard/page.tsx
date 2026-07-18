'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { MetricCard } from '@/components/metric-card';
import { useSimulation } from '@/hooks/use-simulation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Satellite,
  Activity,
  WifiOff,
  Globe2,
  Radio,
  Fuel,
  Battery,
  AlertTriangle,
  Target,
  Play,
  Pause,
  RotateCcw,
  Cpu,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function DashboardPage() {
  const { state, start, pause, reset } = useSimulation();
  const { statistics, metrics, config, rewardHistory } = state;

  const recentRewards = rewardHistory.slice(-30);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Mission <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time constellation metrics and system status
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="glass px-3 py-1.5 rounded-lg flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono">
                STEP
              </span>
              <span className="text-sm font-mono text-cyan-400">
                {config.step}
              </span>
            </div>
            <div className="glass px-3 py-1.5 rounded-lg flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono">
                EP
              </span>
              <span className="text-sm font-mono text-purple-400">
                {config.episode}
              </span>
            </div>
            {config.running ? (
              <Button
                onClick={pause}
                size="sm"
                variant="outline"
                className="glass border-white/10"
              >
                <Pause className="w-4 h-4 mr-1" />
                Pause
              </Button>
            ) : (
              <Button
                onClick={start}
                size="sm"
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                <Play className="w-4 h-4 mr-1" />
                Start
              </Button>
            )}
            <Button
              onClick={reset}
              size="sm"
              variant="outline"
              className="glass border-white/10"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <MetricCard
            title="Total Satellites"
            value={statistics.totalSatellites}
            icon={Satellite}
            color="cyan"
            delay={0}
          />
          <MetricCard
            title="Active"
            value={statistics.activeSatellites}
            icon={Activity}
            color="green"
            delay={0.05}
          />
          <MetricCard
            title="Offline"
            value={statistics.offlineSatellites}
            icon={WifiOff}
            color="red"
            delay={0.1}
          />
          <MetricCard
            title="Coverage"
            value={statistics.coverage}
            unit="%"
            icon={Globe2}
            color="blue"
            trend={2.3}
            delay={0.15}
          />
          <MetricCard
            title="Latency"
            value={statistics.communicationLatency}
            unit="ms"
            icon={Radio}
            color="amber"
            trend={-1.2}
            delay={0.2}
          />
          <MetricCard
            title="Fuel Level"
            value={statistics.fuelLevel}
            unit="%"
            icon={Fuel}
            color="cyan"
            trend={-0.5}
            delay={0.25}
          />
          <MetricCard
            title="Battery Health"
            value={statistics.batteryHealth}
            unit="%"
            icon={Battery}
            color="green"
            trend={1.1}
            delay={0.3}
          />
          <MetricCard
            title="Collision Risk"
            value={statistics.collisionRisk}
            unit="%"
            icon={AlertTriangle}
            color="red"
            trend={0.8}
            delay={0.35}
          />
          <MetricCard
            title="Mission Success"
            value={statistics.missionSuccessRate}
            unit="%"
            icon={Target}
            color="purple"
            trend={1.5}
            delay={0.4}
          />
          <MetricCard
            title="Avg Reward"
            value={metrics.averageReward.toFixed(3)}
            icon={Cpu}
            color="purple"
            trend={3.2}
            delay={0.45}
          />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="glass border-white/5 lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">Average Reward</h3>
                <p className="text-xs text-muted-foreground">
                  Last 30 simulation steps
                </p>
              </div>
              <div className="text-2xl font-mono font-bold text-cyan-400">
                {metrics.averageReward.toFixed(3)}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={recentRewards}>
                <defs>
                  <linearGradient id="rewardGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="step"
                  stroke="rgba(255,255,255,0.2)"
                  fontSize={11}
                />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(10,20,40,0.9)',
                    border: '1px solid rgba(34,211,238,0.2)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="reward"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  fill="url(#rewardGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="glass border-white/5 p-6">
            <h3 className="font-semibold mb-4">System Status</h3>
            <div className="space-y-3">
              {[
                { label: 'Sim Engine', value: config.running ? 'Running' : 'Idle', color: config.running ? 'text-green-400' : 'text-amber-400' },
                { label: 'Speed', value: `${config.speed}x`, color: 'text-cyan-400' },
                { label: 'Debris Sim', value: config.spaceDebris ? 'ON' : 'OFF', color: config.spaceDebris ? 'text-green-400' : 'text-muted-foreground' },
                { label: 'Weather Sim', value: config.weather ? 'ON' : 'OFF', color: config.weather ? 'text-green-400' : 'text-muted-foreground' },
                { label: 'Fuel Limits', value: config.fuelConstraints ? 'ON' : 'OFF', color: config.fuelConstraints ? 'text-green-400' : 'text-muted-foreground' },
                { label: 'Energy Use', value: `${metrics.energyConsumption} kW`, color: 'text-purple-400' },
                { label: 'Coverage Eff.', value: `${metrics.coverageEfficiency}%`, color: 'text-blue-400' },
                { label: 'Collision Avoid', value: `${metrics.collisionAvoidance}%`, color: 'text-green-400' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className={`font-mono ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
