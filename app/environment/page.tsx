'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { useSimulation } from '@/hooks/use-simulation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import {
  Globe2,
  CloudSun,
  Sun,
  Radio,
  Sparkles,
  Orbit,
  Building2,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  Activity,
  Wind,
  Zap,
} from 'lucide-react';

const weatherIcons: Record<string, typeof CloudSun> = {
  Clear: CloudSun,
  Cloudy: CloudSun,
  Storm: Wind,
  Hurricane: Wind,
  'Solar Flare': Sun,
};

export default function EnvironmentPage() {
  const { state, start, pause, reset } = useSimulation();
  const { environment, config } = state;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Environment <span className="gradient-text">Panel</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time space environment conditions and ground station network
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

        {/* Environment Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Earth Rotation', value: `${environment.earthRotation.toFixed(0)}°`, color: 'text-cyan-400', icon: Globe2 },
            { label: 'Comm Delay', value: `${environment.communicationDelay}ms`, color: 'text-amber-400', icon: Radio },
            { label: 'Debris Density', value: `${(environment.spaceDebrisDensity * 100).toFixed(1)}%`, color: 'text-red-400', icon: Sparkles },
            { label: 'Orbital Congestion', value: `${(environment.orbitalCongestion * 100).toFixed(1)}%`, color: 'text-purple-400', icon: Orbit },
            { label: 'Active Storms', value: environment.solarStorms.length, color: 'text-orange-400', icon: Sun },
            { label: 'Weather Events', value: environment.weatherConditions.length, color: 'text-blue-400', icon: CloudSun },
          ].map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={m.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="glass border-white/5 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${m.color}`} />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{m.label}</span>
                  </div>
                  <p className={`text-lg font-bold font-mono ${m.color}`}>{m.value}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* Weather Conditions */}
          <Card className="glass border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <CloudSun className="w-5 h-5 text-blue-400" />
              <h3 className="font-semibold">Weather Conditions</h3>
            </div>
            <div className="space-y-3">
              {environment.weatherConditions.map((w) => {
                const Icon = weatherIcons[w.type] || CloudSun;
                return (
                  <div key={w.id} className="glass rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-mono">{w.type}</p>
                        <p className="text-xs text-muted-foreground">{w.region}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant="outline"
                        className={
                          w.severity > 0.7
                            ? 'text-red-400 border-red-500/20'
                            : w.severity > 0.4
                            ? 'text-amber-400 border-amber-500/20'
                            : 'text-green-400 border-green-500/20'
                        }
                      >
                        {(w.severity * 100).toFixed(0)}%
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1 font-mono">
                        {w.lat.toFixed(1)}°, {w.lon.toFixed(1)}°
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Solar Storms */}
          <Card className="glass border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sun className="w-5 h-5 text-amber-400" />
              <h3 className="font-semibold">Solar Storm Activity</h3>
            </div>
            {environment.solarStorms.length === 0 ? (
              <div className="text-center py-12">
                <Activity className="w-10 h-10 text-green-400/30 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No active solar storms</p>
                <p className="text-xs text-muted-foreground mt-1">Conditions are nominal</p>
              </div>
            ) : (
              <div className="space-y-3">
                {environment.solarStorms.map((storm) => (
                  <motion.div
                    key={storm.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass rounded-lg p-4 border border-amber-500/20"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <span className="font-mono text-sm">{storm.id}</span>
                      </div>
                      <Badge variant="outline" className="text-amber-400 border-amber-500/20">
                        Intensity: {(storm.intensity * 100).toFixed(0)}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Duration: {storm.duration} steps</span>
                      <span>Affected: {storm.affectedSatellites.length} satellites</span>
                    </div>
                    {storm.affectedSatellites.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {storm.affectedSatellites.slice(0, 8).map((s) => (
                          <Badge key={s} variant="outline" className="text-xs font-mono">
                            {s}
                          </Badge>
                        ))}
                        {storm.affectedSatellites.length > 8 && (
                          <span className="text-xs text-muted-foreground">
                            +{storm.affectedSatellites.length - 8} more
                          </span>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Ground Stations */}
        <Card className="glass border-white/5 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold">Ground Station Network</h3>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {environment.groundStations.map((gs) => (
              <div key={gs.id} className="glass rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-cyan-400">{gs.id}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    gs.status === 'Active' ? 'bg-green-400 animate-pulse' :
                    gs.status === 'Standby' ? 'bg-amber-400' : 'bg-red-400'
                  }`} />
                </div>
                <p className="text-sm font-medium mb-1">{gs.name}</p>
                <p className="text-xs text-muted-foreground font-mono">
                  {gs.lat.toFixed(1)}°, {gs.lon.toFixed(1)}°
                </p>
                <Badge
                  variant="outline"
                  className={`mt-2 text-xs ${
                    gs.status === 'Active' ? 'text-green-400 border-green-500/20' :
                    gs.status === 'Standby' ? 'text-amber-400 border-amber-500/20' :
                    'text-red-400 border-red-500/20'
                  }`}
                >
                  {gs.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Orbital Congestion Visualization */}
        <Card className="glass border-white/5 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-purple-400" />
            <h3 className="font-semibold">Orbital Congestion & Debris Map</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Space Debris Density</span>
                <span className="text-sm font-mono text-red-400">
                  {(environment.spaceDebrisDensity * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${environment.spaceDebrisDensity * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Orbital Congestion</span>
                <span className="text-sm font-mono text-purple-400">
                  {(environment.orbitalCongestion * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${environment.orbitalCongestion * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Communication Delay</span>
                <span className="text-sm font-mono text-amber-400">
                  {environment.communicationDelay}ms
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-green-500 to-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(environment.communicationDelay / 200) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
