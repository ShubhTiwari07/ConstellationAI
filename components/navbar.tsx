'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Satellite, LayoutDashboard, Globe2, Cpu, CloudSun, BarChart3, FileText, Radio, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: Satellite },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/constellation', label: 'Constellation', icon: Globe2 },
  { href: '/simulation', label: 'MARL Sim', icon: Cpu },
  { href: '/agents', label: 'Agents', icon: Radio },
  { href: '/environment', label: 'Environment', icon: CloudSun },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/research', label: 'Research', icon: FileText },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/5">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="relative w-9 h-9 flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/20 blur-md" />
            <Satellite className="w-5 h-5 text-cyan-400 relative z-10" />
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-wider gradient-text">
              CONSTELLATION
            </span>
            <span className="text-[10px] text-cyan-400/60 tracking-[0.2em] font-mono">
              AI · MARL
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  active
                    ? 'text-cyan-400'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {active && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-md bg-cyan-500/10 border border-cyan-500/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          className="lg:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden overflow-hidden border-t border-white/5"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-6 py-3 text-sm border-b border-white/5',
                  active ? 'text-cyan-400 bg-cyan-500/5' : 'text-muted-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </motion.nav>
      )}
    </header>
  );
}
