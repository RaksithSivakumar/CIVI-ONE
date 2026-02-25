'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Complaint } from '@/lib/types';
import { AlertCircle, CheckCircle2, Clock, Zap } from 'lucide-react';

export default function OfficerDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await fetch(`/api/complaints?assignedTo=${user?.id}`);
        const data = await res.json();
        setComplaints(data.data || []);
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.id) fetchComplaints();
  }, [user?.id]);

  const stats = [
    { label: 'Assigned', value: complaints.length, icon: AlertCircle, color: 'text-blue-600' },
    { label: 'In Progress', value: complaints.filter((c) => c.status === 'in-progress').length, icon: Clock, color: 'text-orange-600' },
    { label: 'Resolved', value: complaints.filter((c) => c.status === 'resolved').length, icon: CheckCircle2, color: 'text-green-600' },
  ];

  return (
    <DashboardLayout role="officer">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Officer Dashboard</h1>
          <p className="text-muted-foreground">Welcome, {user?.name}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                      {stat.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Assigned Complaints */}
        <Card>
          <CardHeader>
            <CardTitle>Assigned Complaints</CardTitle>
            <CardDescription>Manage and update complaint status</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-8 h-8 border-4 border-border border-t-primary rounded-full"
                />
              </div>
            ) : complaints.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No complaints assigned</p>
            ) : (
              <div className="space-y-3">
                {complaints.slice(0, 5).map((complaint) => (
                  <div key={complaint.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <code className="text-xs font-mono bg-muted px-2 py-1 rounded">
                        {complaint.referenceNumber}
                      </code>
                      <span className={`px-2 py-1 rounded text-xs font-semibold capitalize text-white ${
                        complaint.status === 'resolved' ? 'bg-green-600' :
                        complaint.status === 'in-progress' ? 'bg-orange-600' :
                        'bg-blue-600'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>
                    <p className="font-semibold capitalize">{complaint.serviceType.replace(/-/g, ' ')}</p>
                    <p className="text-sm text-muted-foreground line-clamp-1">{complaint.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">Citizen: {complaint.userName}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
