'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Complaint } from '@/lib/types';

const statusVariant: Record<Complaint['status'], string> = {
  'submitted': 'bg-blue-500/15 text-blue-200 border-blue-500/40',
  'in-progress': 'bg-amber-500/15 text-amber-100 border-amber-500/50',
  'assigned': 'bg-sky-500/15 text-sky-100 border-sky-500/50',
  'resolved': 'bg-emerald-500/15 text-emerald-100 border-emerald-500/50',
};

export default function AdminComplaintsPage() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      const res = await fetch('/api/complaints');
      const data = await res.json();
      setComplaints(data.data || []);
    };
    fetchComplaints();
  }, []);

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Complaints</h1>
          <p className="text-sm text-muted-foreground">
            Cross-department complaint register with SLA-aware status.
          </p>
        </div>

        <Card className="border-slate-800/80 bg-slate-950/80">
          <CardHeader>
            <CardTitle>All Complaints</CardTitle>
            <CardDescription>Filterable register for admin oversight.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[440px]">
              <div className="min-w-full divide-y divide-slate-800/70 text-xs">
                <div className="grid grid-cols-[1.7fr_1.4fr_auto] gap-4 px-4 py-2.5 text-[11px] font-medium text-slate-400">
                  <span>Reference / Citizen</span>
                  <span>Department / Type</span>
                  <span className="text-right">Status</span>
                </div>
                {complaints.map((c) => (
                  <div
                    key={c.id}
                    className="grid grid-cols-[1.7fr_1.4fr_auto] gap-4 px-4 py-3 text-xs hover:bg-slate-900/60"
                  >
                    <div>
                      <code className="rounded-md bg-slate-900/80 px-2 py-0.5 text-[11px] text-slate-200">
                        {c.referenceNumber}
                      </code>
                      <p className="mt-1 text-[11px] text-slate-400">Citizen: {c.userName}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium capitalize text-slate-200">
                        {c.department}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {c.serviceType.replace(/-/g, ' ')}
                      </p>
                    </div>
                    <div className="flex items-center justify-end">
                      <Badge
                        className={`border px-2 py-0.5 text-[10px] font-semibold capitalize ${statusVariant[c.status]}`}
                      >
                        {c.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

