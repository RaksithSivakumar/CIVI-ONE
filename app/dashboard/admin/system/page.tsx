'use client';

import DashboardLayout from '@/components/layout/dashboard-layout';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { ShieldCheck, Server, Bell } from 'lucide-react';

export default function AdminSystemPage() {
  const { user } = useAuth();

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">System Settings</h1>
          <p className="text-sm text-muted-foreground">
            High-level controls for platform behavior and observability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-slate-800/80 bg-slate-950/80 lg:col-span-2">
            <CardHeader>
              <CardTitle>Environment</CardTitle>
              <CardDescription className="text-xs">
                Non-production CIVI-ONE environment, safe for demos and testing.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15">
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">Sandbox mode</p>
                    <p className="text-[11px] text-slate-400">
                      API traffic is mocked; safe for showcasing flows.
                    </p>
                  </div>
                </div>
                <Badge className="border-emerald-500/60 bg-emerald-500/10 text-[10px] text-emerald-100">
                  ACTIVE
                </Badge>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/15">
                    <Server className="h-4 w-4 text-sky-300" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">Background jobs</p>
                    <p className="text-[11px] text-slate-400">
                      SLA evaluation and nightly aggregation.
                    </p>
                  </div>
                </div>
                <Switch checked className="scale-90" aria-readonly />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800/80 bg-slate-950/80">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription className="text-xs">
                Demo-only toggles for system alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-3.5 w-3.5 text-slate-300" />
                  <span>Email alerts for escalations</span>
                </div>
                <Switch checked className="scale-90" aria-readonly />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-3.5 w-3.5 text-slate-300" />
                  <span>Officer assignment notifications</span>
                </div>
                <Switch checked className="scale-90" aria-readonly />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

