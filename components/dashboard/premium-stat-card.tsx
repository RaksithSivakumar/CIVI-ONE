import { ReactNode } from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type PremiumStatCardProps = {
  title: string;
  value: string | number;
  icon: ReactNode;
  trendLabel: string;
  trendValue: string;
  positive?: boolean;
  sparklineData: { x: string | number; y: number }[];
  accent?: 'blue' | 'emerald' | 'amber' | 'red';
  className?: string;
};

const accentMap: Record<NonNullable<PremiumStatCardProps['accent']>, string> = {
  blue: 'from-blue-600/60 via-blue-500/20 to-slate-900/0',
  emerald: 'from-emerald-500/60 via-emerald-400/20 to-slate-900/0',
  amber: 'from-amber-500/60 via-amber-400/20 to-slate-900/0',
  red: 'from-rose-500/60 via-rose-400/20 to-slate-900/0',
};

export function PremiumStatCard({
  title,
  value,
  icon,
  trendLabel,
  trendValue,
  positive = true,
  sparklineData,
  accent = 'blue',
  className,
}: PremiumStatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      <Card
        className={cn(
          'relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-950/90',
          'shadow-[0_18px_45px_rgba(15,23,42,0.9)] backdrop-blur-xl',
          'before:pointer-events-none before:absolute before:inset-[-1px] before:rounded-[22px] before:border before:border-slate-50/5',
          'after:pointer-events-none after:absolute after:inset-x-3 after:-top-10 after:h-24 after:bg-gradient-to-b',
          accentMap[accent],
          className,
        )}
      >
        <div className="relative z-10 flex items-start justify-between p-4 pb-3">
          <div className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
              {title}
            </p>
            <p className="text-2xl font-semibold text-slate-50 tabular-nums">
              {value}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/70 px-2 py-1 text-[11px] font-medium text-slate-300">
              <span
                className={cn(
                  'inline-flex h-1.5 w-1.5 rounded-full',
                  positive ? 'bg-emerald-400' : 'bg-rose-400',
                )}
              />
              <span className={positive ? 'text-emerald-300' : 'text-rose-300'}>
                {trendValue}
              </span>
              <span className="text-slate-500">· {trendLabel}</span>
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/70 ring-1 ring-slate-700/70 text-slate-100">
            {icon}
          </div>
        </div>
        <div className="relative z-10 h-16 px-1 pb-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparklineData}>
              <defs>
                <linearGradient id={`spark-${title}-fill`} x1="0" x2="0" y1="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={accent === 'emerald' ? '#10B981' : accent === 'amber' ? '#F59E0B' : accent === 'red' ? '#EF4444' : '#2563EB'}
                    stopOpacity={0.55}
                  />
                  <stop
                    offset="100%"
                    stopColor={accent === 'emerald' ? '#10B981' : accent === 'amber' ? '#F59E0B' : accent === 'red' ? '#EF4444' : '#2563EB'}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="y"
                stroke={accent === 'emerald' ? '#10B981' : accent === 'amber' ? '#F59E0B' : accent === 'red' ? '#EF4444' : '#2563EB'}
                strokeWidth={1.8}
                fill={`url(#spark-${title}-fill)`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  );
}

