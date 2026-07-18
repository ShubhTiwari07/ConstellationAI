'use client';

import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { Footer } from '@/components/footer';
import { ParticleBackground } from '@/components/particle-background';
import { motion } from 'framer-motion';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative">
      <ParticleBackground density={100} />
      <div className="relative z-10">
        <Navbar />
        <div className="flex pt-16">
          <Sidebar />
          <main className="flex-1 min-w-0 px-4 md:px-6 py-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {children}
            </motion.div>
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}
