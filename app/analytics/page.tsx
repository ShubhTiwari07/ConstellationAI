'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { useSimulation } from '@/hooks/use-simulation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Download,
  Globe2,
  Target,
  Satellite,
  Zap,
  Award,
  AlertTriangle,
  Radio,
  Wifi,
  TrendingUp,
  Activity,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useRef } from 'react';

export default function AnalyticsPage() {
  const { state } = useSimulation();
  const { analyticsHistory, trainingHistory } = state;
  const chartRef = useRef<HTMLDivElement>(null);

  const handleExportPNG = () => {
    if (!chartRef.current) return;
    import('html2canvas').then((html2canvas) => {
      html2canvas.default(chartRef.current as HTMLElement, {
        backgroundColor: '#0a0f1a',
        scale: 2,
      }).then((canvas) => {
        const link = document.createElement('a');
        link.download = `analytics-step-${state.config.step}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }).catch(() => {
      // Fallback: export JSON
      const data = JSON.stringify(analyticsHistory, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analytics-step-${state.config.step}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const chartData = analyticsHistory.slice(-100);
  const trainingData = trainingHistory.slice(-50);

  const charts = [
    {
      title: 'Coverage %',
      icon: Globe2,
      color: '#22d3ee',
      dataKey: 'coverage',
      type: 'area' as const,
    },
    {
      title: 'Mission Success',
      icon: Target,
      color: '#34d399',
      dataKey: 'missionSuccess',
      type: 'area' as const,
    },
    {
      title: 'Satellite Availability',
      icon: Satellite,
      color: '#3b82f6',
      dataKey: 'satelliteAvailability',
      type: 'area' as const,
    },
    {
      title: 'Energy Usage',
      icon: Zap,
      color: '#a78bfa',
      dataKey: 'energyUsage',
      type: 'bar' as const,
    },
    {
      title: 'Reward Curve',
      icon: Award,
      color: '#ec4899',
      dataKey: 'reward',
      type: 'line' as const,
    },
    {
      title: 'Collision Probability',
      icon: AlertTriangle,
      color: '#ef4444',
      dataKey: 'collisionProbability',
      type: 'area' as const,
    },
    {
      title: 'Latency',
      icon: Radio,
      color: '#f59e0b',
      dataKey: 'latency',
      type: 'line' as const,
    },
    {
      title: 'Bandwidth Utilization',
      icon: Wifi,
      color: '#06b6d4',
      dataKey: 'bandwidthUtilization',
      type: 'bar' as const,
    },
  ];

  const tooltipStyle = {
    background: 'rgba(10,20,40,0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    fontSize: '12px',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="gradient-text">Analytics</span> Center
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive simulation analytics with exportable charts
            </p>
          </div>
          <Button onClick={handleExportPNG} className="bg-cyan-500 hover:bg-cyan-600 text-white">
            <Download className="w-4 h-4 mr-2" />
            Export as PNG
          </Button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Data Points', value: analyticsHistory.length, color: 'text-cyan-400', icon: BarChart3 },
            { label: 'Training Episodes', value: trainingHistory.length, color: 'text-purple-400', icon: TrendingUp },
            { label: 'Current Step', value: state.config.step, color: 'text-green-400', icon: Activity },
            { label: 'Current Episode', value: state.config.episode, color: 'text-amber-400', icon: Award },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="glass border-white/5 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${s.color}`} />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
                  </div>
                  <p className={`text-xl font-bold font-mono ${s.color}`}>{s.value}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Grid */}
        <div ref={chartRef} className="grid lg:grid-cols-2 gap-4">
          {charts.map((chart, i) => {
            const Icon = chart.icon;
            return (
              <motion.div
                key={chart.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="glass border-white/5 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Icon className="w-4 h-4" style={{ color: chart.color }} />
                    <h3 className="font-semibold text-sm">{chart.title}</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    {chart.type === 'area' ? (
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id={`grad-${chart.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={chart.color} stopOpacity={0.4} />
                            <stop offset="100%" stopColor={chart.color} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                        <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Area type="monotone" dataKey={chart.dataKey} stroke={chart.color} strokeWidth={2} fill={`url(#grad-${chart.dataKey})`} />
                      </AreaChart>
                    ) : chart.type === 'bar' ? (
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                        <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                        <Bar dataKey={chart.dataKey} fill={chart.color} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    ) : (
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="step" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                        <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line type="monotone" dataKey={chart.dataKey} stroke={chart.color} strokeWidth={2} dot={false} />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </Card>
              </motion.div>
            );
          })}

          {/* Training Performance */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2">
            <Card className="glass border-white/5 p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-pink-400" />
                <h3 className="font-semibold text-sm">Training Performance — Reward vs Loss vs Epsilon</h3>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trainingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="episode" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                  <YAxis yAxisId="left" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                  <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.2)" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line yAxisId="left" type="monotone" dataKey="reward" stroke="#ec4899" strokeWidth={2} dot={false} name="Avg Reward" />
                  <Line yAxisId="right" type="monotone" dataKey="loss" stroke="#f59e0b" strokeWidth={2} dot={false} name="Loss" />
                  <Line yAxisId="right" type="monotone" dataKey="epsilon" stroke="#22d3ee" strokeWidth={2} dot={false} name="Epsilon" />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
