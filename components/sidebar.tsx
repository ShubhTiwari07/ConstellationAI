'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Globe2,
  Cpu,
  Radio,
  CloudSun,
  BarChart3,
  FileText,
  Activity,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/constellation', label: 'Live Constellation', icon: Globe2 },
  { href: '/simulation', label: 'MARL Simulation', icon: Cpu },
  { href: '/agents', label: 'Multi-Agent Panel', icon: Radio },
  { href: '/environment', label: 'Environment', icon: CloudSun },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/research', label: 'Research', icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 glass border-r border-white/5 pt-20 pb-6 sticky top-0 h-screen overflow-y-auto scrollbar-thin">
      <div className="px-4 mb-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg glass">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-green-400 blur-sm animate-pulse" />
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            SYSTEM ONLINE
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group',
                active
                  ? 'text-cyan-400 bg-cyan-500/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              )}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-cyan-400 rounded-full"
                />
              )}
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 mt-4">
        <div className="glass rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="w-3 h-3 text-cyan-400" />
            <span className="font-mono">SIM ENGINE</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Status</span>
            <span className="text-green-400 font-mono">READY</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Agents</span>
            <span className="text-cyan-400 font-mono">40</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
