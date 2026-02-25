'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { User, Bill, Complaint, Payment } from '@/lib/types';
import { Users, BarChart3, AlertCircle, CreditCard } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PremiumStatCard } from '@/components/dashboard/premium-stat-card';
import { RecentActivityTable } from '@/components/dashboard/recent-activity-table';

const mockChartData = [
  { month: 'Jan', payments: 4000, complaints: 240 },
  { month: 'Feb', payments: 3000, complaints: 221 },
  { month: 'Mar', payments: 2000, complaints: 229 },
  { month: 'Apr', payments: 2780, complaints: 200 },
  { month: 'May', payments: 1890, complaints: 220 },
  { month: 'Jun', payments: 2390, complaints: 250 },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, billsRes, complaintsRes, paymentsRes] = await Promise.all([
          fetch('/api/users'),
          fetch('/api/bills'),
          fetch('/api/complaints'),
          fetch('/api/payments'),
        ]);

        const usersData = await usersRes.json();
        const billsData = await billsRes.json();
        const complaintsData = await complaintsRes.json();
        const paymentsData = await paymentsRes.json();

        setUsers(usersData.data || []);
        setBills(billsData.data || []);
        setComplaints(complaintsData.data || []);
        setPayments(paymentsData.data || []);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalTransactions = payments.length;
  const activeRequests = complaints.filter((c) => c.status !== 'resolved').length;
  const pendingComplaints = complaints.filter((c) => c.status === 'submitted' || c.status === 'assigned').length;

  const recentActivity = payments.slice(0, 5).map((p) => ({
    id: p.transactionId,
    type: 'payment' as const,
    title: `${p.department} payment`,
    subtitle: `${p.userName} · ₹${p.amount.toLocaleString()}`,
    status: 'success' as const,
    priority: 'medium' as const,
    timestamp: new Date(p.createdAt).toLocaleDateString(),
  }));

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div>
          <h1 className="mb-2 text-3xl font-bold">CIVI-ONE Control Center</h1>
          <p className="text-sm text-muted-foreground">
            Executive view of revenue, requests and SLA performance across utilities.
          </p>
        </div>

        {/* Premium Stat Row */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <PremiumStatCard
            title="Total Transactions"
            value={totalTransactions}
            icon={<CreditCard className="h-4 w-4" />}
            trendLabel="vs last month"
            trendValue="+14.3%"
            positive
            accent="blue"
            sparklineData={mockChartData.map((d, idx) => ({ x: idx, y: d.payments / 10 }))}
          />
          <PremiumStatCard
            title="Active Requests"
            value={activeRequests}
            icon={<AlertCircle className="h-4 w-4" />}
            trendLabel="within SLA"
            trendValue="82% on track"
            positive
            accent="amber"
            sparklineData={mockChartData.map((d, idx) => ({ x: idx, y: d.complaints }))}
          />
          <PremiumStatCard
            title="Revenue Collected"
            value={`₹${totalRevenue.toLocaleString()}`}
            icon={<BarChart3 className="h-4 w-4" />}
            trendLabel="billing cycle"
            trendValue="+8.9%"
            positive
            accent="emerald"
            sparklineData={mockChartData.map((d, idx) => ({ x: idx, y: d.payments }))}
          />
          <PremiumStatCard
            title="Pending Complaints"
            value={pendingComplaints}
            icon={<Users className="h-4 w-4" />}
            trendLabel="aging & backlog"
            trendValue="12% > SLA"
            positive={false}
            accent="red"
            sparklineData={mockChartData.map((d, idx) => ({ x: idx, y: d.complaints * 1.1 }))}
          />
        </div>

        {/* Charts + Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>System Activity</CardTitle>
              <CardDescription>Payments and complaints trend across the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-background)',
                      border: `1px solid var(--color-border)`,
                    }}
                  />
                  <Line type="monotone" dataKey="payments" stroke="var(--color-primary)" dot={false} />
                  <Line type="monotone" dataKey="complaints" stroke="var(--color-accent)" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Recent Activity</CardTitle>
              <CardDescription className="text-xs">
                Latest payments, complaints and SLA events streaming into CIVI-ONE.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentActivityTable items={recentActivity} />
            </CardContent>
          </Card>
        </div>

        {/* Summary Tables */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Users Summary */}
          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {['citizen', 'officer', 'admin'].map((role) => {
                const count = users.filter((u) => u.role === role).length;
                const percentage = ((count / users.length) * 100 || 0).toFixed(0);
                return (
                  <div key={role} className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-medium capitalize">{role}s</p>
                      <div className="w-full bg-muted rounded-full h-2 mt-1">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-right">
                      {count} ({percentage}%)
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Complaint Status */}
          <Card>
            <CardHeader>
              <CardTitle>Complaint Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {['submitted', 'in-progress', 'assigned', 'resolved'].map((status) => {
                const count = complaints.filter((c) => c.status === status).length;
                const percentage = ((count / complaints.length) * 100 || 0).toFixed(0);
                return (
                  <div key={status} className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-medium capitalize">{status}</p>
                      <div className="w-full bg-muted rounded-full h-2 mt-1">
                        <div
                          className="bg-accent h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-right">
                      {count} ({percentage}%)
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
