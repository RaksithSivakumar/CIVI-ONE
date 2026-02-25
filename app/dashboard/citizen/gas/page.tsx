'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Bill } from '@/lib/types';
import { Flame, Download, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function GasPage() {
  const { user } = useAuth();
  const [bills, setBills] = useState<Bill[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await fetch(`/api/bills?userId=${user?.id}&type=gas`);
        const data = await res.json();
        setBills(data.data || []);
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.id) fetchBills();
  }, [user?.id]);

  return (
    <DashboardLayout role="citizen">
      <div className="space-y-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/20">
            <Flame className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Gas Distribution</h1>
            <p className="text-muted-foreground">Manage your gas bills and complaints</p>
          </div>
        </div>

        {/* Bills Grid */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Your Bills</h2>
          <div className="grid gap-4">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-8 h-8 border-4 border-border border-t-primary rounded-full"
                />
              </div>
            ) : bills.length === 0 ? (
              <Card>
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground">No gas bills found</p>
                </CardContent>
              </Card>
            ) : (
              bills.map((bill) => (
                <motion.div
                  key={bill.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{bill.consumptionPeriod}</CardTitle>
                          <CardDescription>{bill.reference}</CardDescription>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          bill.status === 'paid' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                          bill.status === 'overdue' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                          'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                        }`}>
                          {bill.status.toUpperCase()}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Units</p>
                          <p className="text-lg font-semibold">{bill.units} m³</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Rate</p>
                          <p className="text-lg font-semibold">₹{bill.rate}/unit</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Amount</p>
                          <p className="text-lg font-semibold">₹{bill.amount}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border flex gap-2">
                        <Button asChild variant="outline" size="sm" className="flex-1">
                          <Link href={`/dashboard/citizen/bill/${bill.id}`}>
                            View Details
                          </Link>
                        </Button>
                        {bill.status !== 'paid' && (
                          <Button asChild size="sm" className="flex-1">
                            <Link href={`/dashboard/citizen/payment?billId=${bill.id}`}>
                              <CreditCard className="w-4 h-4 mr-2" />
                              Pay Now
                            </Link>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
