'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import {
  Target,
  Layers,
  Cpu,
  Award,
  Eye,
  Radio,
  Zap,
  Shield,
  TrendingUp,
  AlertTriangle,
  Rocket,
  Brain,
  Network,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

const sections = [
  {
    icon: Target,
    title: 'Problem Statement',
    color: 'text-cyan-400',
    content: [
      'Managing a satellite constellation with tens to hundreds of satellites is a complex, dynamic decision-making problem. Traditional centralized approaches struggle with scalability, real-time adaptability, and the combinatorial explosion of possible configurations.',
      'Each satellite must continuously balance competing objectives: maintain coverage, conserve fuel, avoid collisions, relay communications, and respond to environmental hazards — all while coordinating with neighboring satellites.',
      'Multi-Agent Reinforcement Learning (MARL) offers a paradigm where each satellite learns an optimal policy through trial and error, adapting to changing conditions without explicit programming of every scenario.',
    ],
  },
  {
    icon: Layers,
    title: 'Objectives',
    color: 'text-purple-400',
    list: [
      'Maximize global coverage while minimizing fuel consumption',
      'Enable autonomous collision avoidance through decentralized RL',
      'Optimize inter-satellite communication latency and bandwidth',
      'Balance energy consumption across the constellation',
      'Adapt to dynamic environmental conditions (debris, weather, solar storms)',
      'Demonstrate emergent cooperative behavior among independent agents',
      'Provide interpretable decision logs for each agent action',
    ],
  },
  {
    icon: Cpu,
    title: 'System Architecture',
    color: 'text-green-400',
    content: [
      'The system follows a decentralized, partially observable Markov decision process (Dec-POMDP) architecture. Each satellite operates as an independent agent with local observations, communicating state through a mesh network.',
      'The environment simulator handles orbital mechanics, collision detection, communication propagation, and environmental event generation (solar storms, debris, weather).',
      'A central coordinator collects metrics and computes global rewards, while individual agents maintain their own policy networks and replay buffers.',
    ],
  },
  {
    icon: Brain,
    title: 'MARL Workflow',
    color: 'text-amber-400',
    list: [
      '1. Observe: Each agent receives local state (fuel, battery, signal, altitude, velocity, neighbors, weather, collision risk)',
      '2. Decide: Agent selects an action using ε-greedy policy (explore vs. exploit)',
      '3. Act: Execute the selected action (maintain orbit, adjust altitude, avoid collision, transmit, relay, save power, emergency)',
      '4. Communicate: Share state and intentions with neighboring satellites via inter-satellite links',
      '5. Reward: Receive scalar reward based on coverage, latency, collision avoidance, energy balance, and fuel efficiency',
      '6. Update: Update policy network using Proximal Policy Optimization (PPO) with clipped surrogate objective',
    ],
  },
  {
    icon: Award,
    title: 'Reinforcement Learning Overview',
    color: 'text-pink-400',
    content: [
      'Reinforcement Learning is a machine learning paradigm where an agent learns optimal behavior through interaction with an environment. The agent observes states, takes actions, and receives rewards or penalties.',
      'Over many episodes, the agent learns a policy π(a|s) that maximizes expected cumulative discounted reward. Key concepts include the exploration-exploitation tradeoff, value functions, and the Bellman equation.',
      'In this simulation, we use Proximal Policy Optimization (PPO), a state-of-the-art policy gradient method known for stable training and good sample efficiency in multi-agent settings.',
    ],
  },
  {
    icon: Zap,
    title: 'Reward Function',
    color: 'text-cyan-400',
    subSections: [
      {
        title: 'Positive Rewards',
        icon: CheckCircle2,
        items: [
          'High Coverage: +0.1 × coverage_contribution',
          'Low Latency: +0.1 to +0.4 for successful transmission',
          'Collision Avoidance: +0.3 to +0.6 when risk > 0.3',
          'Successful Communication: +0.1 to +0.4 for relay',
          'Balanced Energy: +0.2 to +0.4 for power saving when battery < 30%',
        ],
      },
      {
        title: 'Negative Rewards',
        icon: XCircle,
        items: [
          'Fuel Waste: -0.05 to -0.15 for altitude/collision maneuvers',
          'Communication Failure: -0.05 to -0.2 for missed transmissions',
          'Collision Risk: -0.1 to -0.3 when risk > 0.5 and not avoiding',
          'High Latency: -0.05 to -0.2 for low battery non-saving actions',
          'Low Coverage: Implicit penalty via reduced positive reward',
          'Solar Storm Impact: -0.1 to -0.3 per affected satellite',
        ],
      },
    ],
  },
  {
    icon: Eye,
    title: 'State Space',
    color: 'text-blue-400',
    list: [
      'Fuel Level (0-100%)',
      'Battery Level (0-100%)',
      'Signal Strength (-100 to -20 dBm)',
      'Altitude (400-36000 km)',
      'Velocity (3.0-7.8 km/s)',
      'Nearby Satellites (count and IDs)',
      'Ground Station Visibility (boolean)',
      'Weather Conditions (clear/storm/hurricane/solar flare)',
      'Collision Risk (0-1 probability)',
    ],
  },
  {
    icon: Radio,
    title: 'Action Space',
    color: 'text-purple-400',
    list: [
      'Maintain Orbit — Hold current trajectory, no fuel expenditure',
      'Adjust Altitude — Compensate for drag or reposition for coverage',
      'Avoid Collision — Execute evasive maneuver per collision protocol',
      'Transmit Data — Downlink telemetry to visible ground station',
      'Relay Communication — Forward data for neighboring satellite',
      'Save Power — Enter low-power mode during eclipse or low battery',
      'Emergency Mode — Autonomous survival during critical system failure',
    ],
  },
  {
    icon: Rocket,
    title: 'Applications',
    color: 'text-green-400',
    list: [
      'Mega-constellation management (Starlink, OneWeb, Kuiper)',
      'Autonomous collision avoidance for space traffic management',
      'Dynamic bandwidth allocation for satellite internet',
      'Earth observation satellite task scheduling',
      'Deep space communication relay optimization',
      'Disaster response constellation reconfiguration',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Advantages',
    color: 'text-amber-400',
    list: [
      'Scalability: Decentralized agents handle large constellations efficiently',
      'Adaptability: Agents learn to respond to novel environmental conditions',
      'Robustness: No single point of failure — agents operate independently',
      'Optimality: Continuous learning improves policies over time',
      'Interpretability: Decision logs provide explainable AI behavior',
      'Cost Efficiency: Reduced ground station operator workload',
    ],
  },
  {
    icon: AlertTriangle,
    title: 'Limitations',
    color: 'text-red-400',
    list: [
      'Training Time: RL requires many episodes to converge',
      'Sim-to-Real Gap: Simulated dynamics may not perfectly match reality',
      'Safety Guarantees: Exploration can lead to unsafe actions during training',
      'Communication Overhead: Multi-agent coordination requires bandwidth',
      'Non-Stationarity: Each agent faces a changing environment as others learn',
      'Reward Shaping: Designing reward functions is non-trivial and domain-specific',
    ],
  },
  {
    icon: Network,
    title: 'Future Scope',
    color: 'text-pink-400',
    list: [
      'Integration with real orbital mechanics propagators (SGP4)',
      'Transfer learning from simulation to real satellite operations',
      'Hierarchical multi-agent architectures for layered control',
      'Graph neural networks for inter-agent communication',
      'Safe RL with constrained policy optimization',
      'Federated learning across constellation operators',
      'Quantum-enhanced optimization for large-scale coordination',
    ],
  },
];

export default function ResearchPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Research <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            MARL for Dynamic Satellite Constellation Management — Technical overview
          </p>
        </div>

        {/* Architecture Diagram */}
        <Card className="glass border-white/5 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Network className="w-5 h-5 text-cyan-400" />
            <h2 className="font-semibold">MARL Architecture Overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Eye, label: 'Observation', desc: 'Local state vector', color: 'text-cyan-400' },
              { icon: Brain, label: 'Policy Network', desc: 'PPO agent', color: 'text-purple-400' },
              { icon: Radio, label: 'Action', desc: '7 discrete actions', color: 'text-green-400' },
              { icon: Award, label: 'Reward', desc: 'Scalar feedback', color: 'text-amber-400' },
            ].map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={node.label} className="flex items-center gap-3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-4 flex-1 text-center"
                  >
                    <Icon className={`w-8 h-8 ${node.color} mx-auto mb-2`} />
                    <p className="text-sm font-semibold">{node.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{node.desc}</p>
                  </motion.div>
                  {i < 3 && <ArrowRight className="w-4 h-4 text-muted-foreground hidden md:block" />}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Research Sections */}
        <div className="grid lg:grid-cols-2 gap-4">
          {sections.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.6) }}
              >
                <Card className="glass border-white/5 p-6 h-full hover:border-white/10 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${section.color}`} />
                    </div>
                    <h2 className="font-semibold text-lg">{section.title}</h2>
                  </div>

                  {section.content && (
                    <div className="space-y-3">
                      {section.content.map((p, j) => (
                        <p key={j} className="text-sm text-muted-foreground leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}

                  {section.list && (
                    <ul className="space-y-2">
                      {section.list.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full ${section.color.replace('text-', 'bg-')} mt-1.5 shrink-0`} />
                          <span className="text-muted-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.subSections && (
                    <div className="space-y-4">
                      {section.subSections.map((sub, j) => {
                        const SubIcon = sub.icon;
                        return (
                          <div key={j}>
                            <div className="flex items-center gap-2 mb-2">
                              <SubIcon className={`w-4 h-4 ${sub.title === 'Positive Rewards' ? 'text-green-400' : 'text-red-400'}`} />
                              <h3 className="text-sm font-semibold">{sub.title}</h3>
                            </div>
                            <ul className="space-y-1.5 ml-6">
                              {sub.items.map((item, k) => (
                                <li key={k} className="text-sm text-muted-foreground leading-relaxed">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Workflow Visualization */}
        <Card className="glass border-white/5 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-cyan-400" />
            <h2 className="font-semibold">Simulation Step Cycle</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { step: '01', label: 'Observe', desc: 'Read environment state', color: 'text-cyan-400' },
              { step: '02', label: 'Choose', desc: 'Select action via policy', color: 'text-purple-400' },
              { step: '03', label: 'Update', desc: 'Advance orbital position', color: 'text-green-400' },
              { step: '04', label: 'Communicate', desc: 'Share state with neighbors', color: 'text-amber-400' },
              { step: '05', label: 'Reward', desc: 'Compute scalar feedback', color: 'text-pink-400' },
              { step: '06', label: 'Learn', desc: 'Update policy network', color: 'text-blue-400' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-lg p-4 text-center relative"
              >
                <span className={`text-2xl font-bold font-mono ${s.color} opacity-30`}>
                  {s.step}
                </span>
                <p className="text-sm font-semibold mt-1">{s.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
