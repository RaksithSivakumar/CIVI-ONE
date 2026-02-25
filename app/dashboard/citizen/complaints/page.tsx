'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Complaint } from '@/lib/types';
import { AlertCircle, Plus, Clock, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ComplaintsPage() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await fetch(`/api/complaints?userId=${user?.id}`);
        const data = await res.json();
        setComplaints(data.data || []);
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.id) fetchComplaints();
  }, [user?.id]);

  const open = complaints.filter((c) => c.status !== 'resolved');
  const resolved = complaints.filter((c) => c.status === 'resolved');
  const filtered =
    filter === 'open' ? open : filter === 'resolved' ? resolved : complaints;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'in-progress':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400';
      case 'assigned':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400';
      case 'resolved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400';
    }
  };

  return (
    <DashboardLayout role="citizen">
      <div className="space-y-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/20">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Service Requests</h1>
              <p className="text-muted-foreground">Track and manage all your complaints</p>
            </div>
          </div>
          <Button asChild>
            <Link href="/dashboard/citizen/complaints/new">
              <Plus className="w-4 h-4 mr-2" />
              New Request
            </Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({complaints.length})</TabsTrigger>
            <TabsTrigger value="open">Open ({open.length})</TabsTrigger>
            <TabsTrigger value="resolved">Resolved ({resolved.length})</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="mt-6 space-y-4">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-8 h-8 border-4 border-border border-t-primary rounded-full"
                />
              </div>
            ) : filtered.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center">
                  <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                  <p className="text-muted-foreground">
                    {filter === 'open'
                      ? 'No open complaints'
                      : filter === 'resolved'
                      ? 'No resolved complaints yet'
                      : 'No complaints yet. Everything looks good!'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filtered.map((complaint) => (
                <motion.div
                  key={complaint.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Link href={`/dashboard/citizen/complaints/${complaint.referenceNumber}`}>
                    <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <code className="text-xs font-mono bg-muted px-2 py-1 rounded">
                                {complaint.referenceNumber}
                              </code>
                              <span className={`px-2 py-1 rounded text-xs font-semibold capitalize ${getStatusColor(complaint.status)}`}>
                                {complaint.status}
                              </span>
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                complaint.priority === 'urgent' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                                complaint.priority === 'high' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400' :
                                complaint.priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                                'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                              }`}>
                                {complaint.priority.toUpperCase()}
                              </span>
                            </div>
                            <CardTitle className="capitalize">
                              {complaint.serviceType.replace(/-/g, ' ')}
                            </CardTitle>
                            <CardDescription className="mt-2 line-clamp-2">
                              {complaint.description}
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">
                              {new Date(complaint.createdAt).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {complaint.department}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      {complaint.timeline.length > 0 && (
                        <CardContent>
                          <div className="flex gap-2">
                            {complaint.timeline.map((event, idx) => (
                              <div
                                key={idx}
                                className={`w-2 h-2 rounded-full ${
                                  event.status === complaint.status
                                    ? 'bg-primary'
                                    : 'bg-muted'
                                }`}
                              />
                            ))}
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  </Link>
                </motion.div>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
