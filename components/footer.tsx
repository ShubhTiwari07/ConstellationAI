import { Satellite, Github, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/5 glass mt-12">
      <div className="px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Satellite className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold gradient-text">ConstellationAI</span>
            <span className="text-xs text-muted-foreground ml-2">
              MARL Satellite Constellation Management
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <Link href="/research" className="hover:text-cyan-400 transition-colors">
              Research
            </Link>
            <Link href="/analytics" className="hover:text-cyan-400 transition-colors">
              Analytics
            </Link>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/5 text-center text-xs text-muted-foreground">
          <p>
            Simulated data for research and demonstration purposes. No real
            satellite communication is performed.
          </p>
          <p className="mt-1 font-mono">
            Built with Next.js · React Three Fiber · Framer Motion · Recharts
          </p>
        </div>
      </div>
    </footer>
  );
}
