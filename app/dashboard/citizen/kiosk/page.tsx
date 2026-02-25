'use client';

import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { Languages, Zap, Flame, Building2, Clock, ChevronRight } from 'lucide-react';

const IDLE_TIMEOUT_MS = 30_000;

const languages = ['English', 'हिन्दी', 'मराठी', 'தமிழ்'];

const actions = [
  { label: 'Pay Utility Bill', icon: <Zap className="h-7 w-7" />, color: 'from-blue-500 to-emerald-400' },
  { label: 'File Complaint', icon: <Building2 className="h-7 w-7" />, color: 'from-emerald-500 to-sky-400' },
  { label: 'Track Request', icon: <Clock className="h-7 w-7" />, color: 'from-violet-500 to-indigo-400' },
  { label: 'Gas Service', icon: <Flame className="h-7 w-7" />, color: 'from-amber-500 to-orange-400' },
];

export default function CitizenKioskPage() {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const reset = () => {
      setIdle(false);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIdle(true), IDLE_TIMEOUT_MS);
    };
    reset();
    window.addEventListener('mousemove', reset);
    window.addEventListener('keydown', reset);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('mousemove', reset);
      window.removeEventListener('keydown', reset);
    };
  }, []);

  return (
    <DashboardLayout role="citizen">
      <div className="relative -mx-4 -mt-4 h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 pb-6 pt-4 md:-mx-8 md:-mt-8 md:h-[calc(100vh-6rem)] md:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1d4ed8_0,transparent_45%),radial-gradient(circle_at_bottom_right,#10b981_0,transparent_45%)] opacity-40" />
        <div className="relative z-10 flex h-full flex-col gap-6">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-slate-900/80 ring-1 ring-slate-700/80">
                <Languages className="h-4 w-4 text-emerald-300" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-50">CIVI-ONE Kiosk Mode</p>
                <p className="text-[11px] text-slate-400">
                  Touch-first interface for smart city terminals.
                </p>
              </div>
            </div>
            <div className="hidden items-center gap-2 text-[11px] text-slate-400 md:flex">
              <Clock className="h-3.5 w-3.5" />
              <span>Auto resets after inactivity</span>
            </div>
          </div>

          <div className="grid flex-1 gap-6 md:grid-cols-[1.1fr_minmax(0,1.4fr)]">
            <motion.section
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-center gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/85 p-6 shadow-[0_26px_80px_rgba(15,23,42,0.9)] backdrop-blur-2xl"
            >
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Step 1 · Language
              </p>
              <h1 className="text-3xl font-semibold text-slate-50 md:text-4xl">
                Choose your preferred language to begin.
              </h1>
              <p className="max-w-sm text-sm text-slate-400">
                Large, accessible tiles and a minimal flow designed for high-traffic civic kiosks
                in stations, ward offices and public spaces.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-2">
                {languages.map((lang) => (
                  <Button
                    key={lang}
                    size="lg"
                    className="h-16 rounded-2xl bg-slate-900/90 text-base font-semibold text-slate-100 ring-1 ring-slate-700/80 transition-transform hover:-translate-y-0.5 hover:bg-slate-800"
                  >
                    {lang}
                  </Button>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex flex-col justify-center gap-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Step 2 · What would you like to do?
              </p>
              <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-2">
                {actions.map((action) => (
                  <motion.button
                    key={action.label}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.99 }}
                    className="flex flex-col items-start justify-between rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-900/90 to-slate-950/95 p-4 text-left shadow-[0_22px_60px_rgba(15,23,42,0.9)]"
                  >
                    <div
                      className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${action.color} text-slate-50`}
                    >
                      {action.icon}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-50">{action.label}</p>
                      <p className="text-[11px] text-slate-400">
                        Optimised for kiosk workflows. No keyboard required.
                      </p>
                    </div>
                    <div className="mt-2 flex w-full items-center justify-between text-[11px] text-slate-400">
                      <span>Tap to continue</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.section>
          </div>

          {idle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/80"
            >
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-3xl border border-slate-800/80 bg-slate-950/95 px-10 py-8 text-center shadow-[0_26px_80px_rgba(0,0,0,0.9)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Idle Mode
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-50">
                  CIVI-ONE kiosk is ready for the next citizen.
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Touch anywhere on the screen to restart the guided experience.
                </p>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

