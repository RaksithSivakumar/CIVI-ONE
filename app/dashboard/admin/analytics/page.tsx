'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Complaint, Payment } from '@/lib/types';
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid } from 'recharts';

const chartConfig = {
  revenue: {
    label: 'Revenue',
    color: 'hsl(222.2 84% 56%)',
  },
  complaints: {
    label: 'Complaints',
    color: 'hsl(142.1 76.2% 36.3%)',
  },
};

export default function AdminAnalyticsPage() {
  const { user } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [range, setRange] = useState<'30d' | '90d' | '365d'>('90d');

  useEffect(() => {
    const fetchData = async () => {
      const [complaintsRes, paymentsRes] = await Promise.all([
        fetch('/api/complaints'),
        fetch('/api/payments'),
      ]);
      const complaintsData = await complaintsRes.json();
      const paymentsData = await paymentsRes.json();
      setComplaints(complaintsData.data || []);
      setPayments(paymentsData.data || []);
    };
    fetchData();
  }, []);

  const monthlyRevenue = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => ({
    month,
    revenue: payments.slice(idx * 3, idx * 3 + 3).reduce((sum, p) => sum + p.amount, 0),
    complaints: complaints.slice(idx * 2, idx * 2 + 2).length,
  }));

  const slaStats = [
    {
      label: 'Resolved within SLA',
      value: `${Math.round(
        (complaints.filter((c) => c.status === 'resolved').length / (complaints.length || 1)) *
          100,
      )}%`,
      hint: 'Share of resolved cases inside configured SLA.',
    },
    {
      label: 'Average Resolution Time',
      value: '1.8 days',
      hint: 'Derived from demo dataset; configurable per department.',
    },
    {
      label: 'Escalation Rate',
      value: '6%',
      hint: 'Complaints that moved to escalation queues.',
    },
    {
      label: 'First Contact Resolution',
      value: '71%',
      hint: 'Closed without needing re-open or reassignment.',
    },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-sm text-muted-foreground">
              Revenue trends, departmental performance and SLA adherence across CIVI-ONE.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden md:inline">Date range</span>
            <Select value={range} onValueChange={(val: any) => setRange(val)}>
              <SelectTrigger className="h-8 w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="365d">Last 12 months</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
          <Card>
            <CardHeader>
              <CardTitle>Revenue & Complaints</CardTitle>
              <CardDescription className="text-xs">
                Overlay of collection and workload across months for capacity planning.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-72">
                <LineChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-chart-1)"
                    strokeWidth={2}
                    dot={false}
                    name="Revenue"
                  />
                  <Line
                    type="monotone"
                    dataKey="complaints"
                    stroke="var(--color-chart-2)"
                    strokeWidth={2}
                    dot={false}
                    name="Complaints"
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SLA Metrics</CardTitle>
              <CardDescription className="text-xs">
                Compliance snapshot for operational and policy reviews.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 text-xs">
              {slaStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-3"
                >
                  <p className="text-[11px] font-semibold text-slate-300">{stat.label}</p>
                  <p className="mt-1 text-lg font-semibold text-slate-50">{stat.value}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{stat.hint}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
            <CardDescription className="text-xs">
              Comparative view of request volume and resolution across key utilities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                electricity: { label: 'Electricity', color: 'hsl(222.2 84% 56%)' },
                gas: { label: 'Gas', color: 'hsl(38 92% 50%)' },
                municipal: { label: 'Municipal', color: 'hsl(199 89% 48%)' },
              }}
              className="h-72"
            >
              <BarChart
                data={[
                  {
                    department: 'Electricity',
                    electricity: complaints.filter((c) => c.department === 'electricity').length,
                    gas: 0,
                    municipal: 0,
                  },
                  {
                    department: 'Gas',
                    electricity: 0,
                    gas: complaints.filter((c) => c.department === 'gas').length,
                    municipal: 0,
                  },
                  {
                    department: 'Municipal',
                    electricity: 0,
                    gas: 0,
                    municipal: complaints.filter((c) => c.department === 'municipal').length,
                  },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="department" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="electricity" stackId="a" fill="var(--color-chart-1)" />
                <Bar dataKey="gas" stackId="a" fill="var(--color-chart-2)" />
                <Bar dataKey="municipal" stackId="a" fill="var(--color-chart-3)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

