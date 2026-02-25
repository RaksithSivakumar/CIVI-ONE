'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Bill, Complaint, Payment } from '@/lib/types';
import { AlertCircle, FileText, CreditCard, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function CitizenDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [bills, setBills] = useState<Bill[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const [billsRes, complaintsRes, paymentsRes] = await Promise.all([
          fetch(`/api/bills?userId=${user.id}`),
          fetch(`/api/complaints?userId=${user.id}`),
          fetch(`/api/payments?userId=${user.id}`),
        ]);

        const billsData = await billsRes.json();
        const complaintsData = await complaintsRes.json();
        const paymentsData = await paymentsRes.json();

        setBills(billsData.data || []);
        setComplaints(complaintsData.data || []);
        setPayments(paymentsData.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchData();
  }, [user]);

  const pendingBills = bills.filter((b) => b.status === 'pending' || b.status === 'overdue');
  const openComplaints = complaints.filter((c) => c.status !== 'resolved');
  const totalDue = pendingBills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <DashboardLayout role="citizen">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants}>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">
              Welcome, {user?.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground">Manage your civic utilities in one place</p>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Active Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{openComplaints.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Pending or In Progress</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Bills Due
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{pendingBills.length}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Total: ₹{totalDue.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Resolved
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {complaints.filter((c) => c.status === 'resolved').length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Completed requests</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Paid
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{payments.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Successful transactions</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Department Cards */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-semibold mb-4">Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Electricity', icon: '⚡', href: '/dashboard/citizen/electricity', color: 'from-yellow-500/20 to-yellow-600/20' },
              { name: 'Gas', icon: '🔥', href: '/dashboard/citizen/gas', color: 'from-orange-500/20 to-orange-600/20' },
              { name: 'Municipal', icon: '🏢', href: '/dashboard/citizen/municipal', color: 'from-blue-500/20 to-blue-600/20' },
            ].map((dept) => (
              <Link key={dept.name} href={dept.href}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`p-6 rounded-xl bg-gradient-to-br ${dept.color} border border-border hover:border-primary/50 transition-all cursor-pointer group`}
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {dept.icon}
                  </div>
                  <h3 className="font-semibold text-foreground">{dept.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Bills & Requests</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Bills */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Bills</CardTitle>
              <CardDescription>Your latest statements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {bills.slice(0, 3).map((bill) => (
                <div key={bill.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium capitalize">{bill.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(bill.issuedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right ml-2">
                    <p className="text-sm font-semibold">₹{bill.amount}</p>
                    <p className={`text-xs capitalize ${
                      bill.status === 'paid' ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {bill.status}
                    </p>
                  </div>
                </div>
              ))}
              <Button asChild variant="outline" className="w-full mt-2">
                <Link href="/dashboard/citizen/payments">View All Bills</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Complaints */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Requests</CardTitle>
              <CardDescription>Your service requests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {complaints.slice(0, 3).map((complaint) => (
                <div key={complaint.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{complaint.referenceNumber}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {complaint.serviceType.replace(/-/g, ' ')}
                    </p>
                  </div>
                  <div className="text-right ml-2">
                    <p className={`text-xs font-semibold capitalize ${
                      complaint.status === 'resolved' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {complaint.status}
                    </p>
                  </div>
                </div>
              ))}
              <Button asChild variant="outline" className="w-full mt-2">
                <Link href="/dashboard/citizen/complaints">View All</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
