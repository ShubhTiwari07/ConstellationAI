'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { ParticleBackground } from '@/components/particle-background';
import {
  Satellite,
  Cpu,
  Globe2,
  Zap,
  Network,
  Radar,
  Activity,
  Shield,
  ArrowRight,
  Brain,
  Orbit,
  Radio,
} from 'lucide-react';

const Globe = dynamic(() => import('@/components/globe').then((m) => m.Globe), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
    </div>
  ),
});

const features = [
  {
    icon: Cpu,
    title: 'Multi-Agent RL',
    description:
      'Each satellite operates as an independent reinforcement learning agent, optimizing its own policy while coordinating with neighbors.',
  },
  {
    icon: Globe2,
    title: '3D Constellation View',
    description:
      'Interactive 3D Earth visualization with real-time satellite tracking, orbital paths, and communication links.',
  },
  {
    icon: Zap,
    title: 'Dynamic Simulation',
    description:
      'Live simulation with configurable speed, debris, weather, and fuel constraints. Watch agents learn in real-time.',
  },
  {
    icon: Network,
    title: 'Mesh Communication',
    description:
      'Satellites relay data through inter-satellite links, forming an adaptive mesh network for global coverage.',
  },
  {
    icon: Radar,
    title: 'Collision Avoidance',
    description:
      'Agents detect and evade space debris and neighboring satellites using proximity-aware reward signals.',
  },
  {
    icon: Activity,
    title: 'Live Analytics',
    description:
      'Real-time charts for reward curves, coverage efficiency, energy consumption, and collision probability.',
  },
];

const objectives = [
  'Maximize global coverage while minimizing fuel consumption',
  'Enable autonomous collision avoidance through decentralized RL',
  'Optimize inter-satellite communication latency',
  'Balance energy consumption across the constellation',
  'Adapt to dynamic environmental conditions (debris, weather, solar storms)',
  'Demonstrate emergent cooperative behavior among agents',
];

const architecture = [
  { icon: Brain, label: 'RL Agents', desc: '40 independent PPO agents' },
  { icon: Orbit, label: 'Environment', desc: 'Orbital mechanics simulator' },
  { icon: Radio, label: 'Communication', desc: 'Mesh relay network' },
  { icon: Shield, label: 'Safety Layer', desc: 'Collision avoidance protocol' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen relative">
      <ParticleBackground density={200} />
      <div className="relative z-10">
        <Navbar />

        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-mono text-cyan-400 tracking-wider">
                  MULTI-AGENT REINFORCEMENT LEARNING
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                <span className="gradient-text">Constellation</span>
                <span className="text-foreground">AI</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                A futuristic research dashboard demonstrating{' '}
                <span className="text-cyan-400">Multi-Agent Reinforcement Learning</span>{' '}
                for dynamic satellite constellation management. Watch 40
                autonomous agents learn to optimize coverage, avoid
                collisions, and coordinate communication in real-time.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/dashboard">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow"
                  >
                    Launch Dashboard
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
                <Link href="/simulation">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-8 py-3.5 rounded-lg glass border border-white/10 text-foreground font-semibold hover:border-cyan-500/30 transition-colors"
                  >
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    Start Simulation
                  </motion.button>
                </Link>
              </div>

              <div className="flex gap-8 pt-4">
                {[
                  { value: '40', label: 'RL Agents' },
                  { value: '5', label: 'Orbit Types' },
                  { value: '100+', label: 'Sim Steps' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-cyan-400 font-mono">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl" />
              <Globe
                height="500px"
                autoRotate
                showOrbits
                showLinks
              />
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Key <span className="gradient-text">Features</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A comprehensive simulation platform for AI-driven satellite
                constellation management
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="glass rounded-xl p-6 border border-white/5 hover:border-cyan-500/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Research Objectives */}
        <section className="py-24 px-6">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Research <span className="gradient-text">Objectives</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-4">
              {objectives.map((obj, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 glass rounded-lg p-4 border border-white/5"
                >
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-mono text-cyan-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {obj}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture Preview */}
        <section className="py-24 px-6">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                System <span className="gradient-text">Architecture</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A decentralized multi-agent architecture with shared environment
                state
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {architecture.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-6 text-center border border-white/5 hover:border-cyan-500/20 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-cyan-400" />
                    </div>
                    <h3 className="font-semibold mb-1">{item.label}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-12 flex justify-center">
              <Link href="/research">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg glass border border-white/10 text-sm font-medium hover:border-cyan-500/30 transition-colors"
                >
                  Explore Full Architecture
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6">
          <div className="container mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative glass-strong rounded-2xl p-12 text-center border border-cyan-500/20 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 animate-gradient" />
              <div className="relative">
                <Satellite className="w-12 h-12 text-cyan-400 mx-auto mb-6 animate-float" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to <span className="gradient-text">Launch</span>?
                </h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                  Enter the command center and watch 40 RL agents manage a
                  satellite constellation in real-time. Adjust parameters,
                  observe emergent behavior, and export analytics.
                </p>
                <Link href="/dashboard">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/30"
                  >
                    Enter Command Center
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="border-t border-white/5 glass py-8 px-6">
          <div className="container mx-auto max-w-6xl text-center text-sm text-muted-foreground">
            <p>
              ConstellationAI — Simulated research dashboard for MARL-based
              satellite constellation management
            </p>
            <p className="mt-1 font-mono text-xs">
              Built with Next.js · React Three Fiber · Framer Motion · Recharts
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
