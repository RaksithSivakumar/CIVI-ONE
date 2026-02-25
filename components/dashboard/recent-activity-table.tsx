import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';

export type ActivityItem = {
  id: string;
  type: 'payment' | 'complaint' | 'sla' | 'system';
  title: string;
  subtitle: string;
  status: 'success' | 'warning' | 'error' | 'neutral';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  timestamp: string;
};

type Props = {
  items: ActivityItem[];
  className?: string;
};

export function RecentActivityTable({ items, className }: Props) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ActivityItem['status']>('all');

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        item.id.toLowerCase().includes(query.toLowerCase());

      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [items, query, statusFilter]);

  const statusVariant: Record<ActivityItem['status'], string> = {
    success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    error: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    neutral: 'bg-slate-500/15 text-slate-300 border-slate-500/20',
  };

  const priorityVariant: Record<NonNullable<ActivityItem['priority']>, string> = {
    low: 'bg-slate-700/40 text-slate-300 border-slate-600/60',
    medium: 'bg-sky-600/20 text-sky-200 border-sky-500/50',
    high: 'bg-amber-500/20 text-amber-100 border-amber-500/60',
    urgent: 'bg-rose-600/25 text-rose-100 border-rose-500/70 animate-[pulse_1.8s_ease-in-out_infinite]',
  };

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
          Recent Activity
        </p>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search by ID, type or status"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-8 w-40 bg-slate-950/50 text-xs placeholder:text-slate-500 sm:w-56"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="h-8 rounded-md border border-slate-700 bg-slate-950/50 px-2 text-xs text-slate-200 outline-none"
          >
            <option value="all">All</option>
            <option value="success">Success</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
            <option value="neutral">Neutral</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/60 backdrop-blur-xl">
        <div className="grid grid-cols-[1.3fr_minmax(0,1.1fr)_auto_auto] gap-3 border-b border-slate-800/80 px-4 py-2.5 text-[11px] font-medium text-slate-400">
          <span>Event</span>
          <span className="hidden sm:block">Details</span>
          <span className="text-right">Status</span>
          <span className="hidden text-right sm:block">When</span>
        </div>
        <div className="divide-y divide-slate-800/70">
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-center text-xs text-slate-500">
              No activity matches this filter.
            </div>
          )}
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className="grid cursor-pointer grid-cols-[1.3fr_minmax(0,1.1fr)_auto_auto] items-center gap-3 px-4 py-3 text-xs hover:bg-slate-900/60"
            >
              <div className="space-y-0.5">
                <p className="font-medium text-slate-100">{item.title}</p>
                <p className="text-[11px] text-slate-500">{item.id}</p>
              </div>
              <div className="hidden min-w-0 sm:block">
                <p className="truncate text-[11px] text-slate-400">{item.subtitle}</p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <Badge
                  className={cn(
                    'border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                    statusVariant[item.status],
                  )}
                >
                  {item.status === 'success'
                    ? 'Success'
                    : item.status === 'warning'
                    ? 'Attention'
                    : item.status === 'error'
                    ? 'Error'
                    : 'Info'}
                </Badge>
                {item.priority && (
                  <Badge
                    className={cn(
                      'hidden border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide sm:inline-flex',
                      priorityVariant[item.priority],
                    )}
                  >
                    {item.priority}
                  </Badge>
                )}
              </div>
              <div className="hidden text-right text-[11px] text-slate-500 sm:block">
                {item.timestamp}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

