'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useSearchParams } from 'next/navigation';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion } from 'framer-motion';
import { Payment, Bill } from '@/lib/types';
import { CreditCard, Check } from 'lucide-react';
import { toast } from 'sonner';
import { PaymentModal } from '@/components/payments/payment-modal';

export default function PaymentsPage() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const billId = searchParams.get('billId');

  const [payments, setPayments] = useState<Payment[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [selectedBillId, setSelectedBillId] = useState(billId || '');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [paymentsRes, billsRes] = await Promise.all([
          fetch(`/api/payments?userId=${user?.id}`),
          fetch(`/api/bills?userId=${user?.id}`),
        ]);

        const paymentsData = await paymentsRes.json();
        const billsData = await billsRes.json();

        setPayments(paymentsData.data || []);
        setBills(billsData.data?.filter((b: Bill) => b.status !== 'paid') || []);
      } finally {
        setIsLoadingData(false);
      }
    };

    if (user?.id) fetchData();
  }, [user?.id]);

  const selectedBill = bills.find((b) => b.id === selectedBillId);

  const handlePayment = async (metadata: Record<string, any>): Promise<string> => {
    if (!selectedBill) {
      toast.error('Please select a bill');
      throw new Error('No bill selected');
    }

    const response = await fetch('/api/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user?.id,
        userName: user?.name,
        billId: selectedBill.id,
        amount: selectedBill.amount,
        method: paymentMethod,
        department: selectedBill.type,
        metadata,
      }),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.error);

    toast.success('Payment processed successfully');
    setSelectedBillId('');

    const updatedPayments = await fetch(`/api/payments?userId=${user?.id}`);
    const updatedData = await updatedPayments.json();
    setPayments(updatedData.data || []);

    return data.data.transactionId ?? 'CIVI-TXN-2026-0001';
  };

  return (
    <DashboardLayout role="citizen">
      <div className="space-y-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20">
            <CreditCard className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Payments</h1>
            <p className="text-muted-foreground">Pay bills and view transaction history</p>
          </div>
        </div>

        {/* Payment Form */}
        <Card className="border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Pay a Bill</CardTitle>
            <CardDescription>Select bill and choose payment method</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
                <div>
                <label className="text-sm font-medium mb-2 block">Select Bill</label>
                <Select value={selectedBillId} onValueChange={setSelectedBillId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a bill to pay" />
                  </SelectTrigger>
                  <SelectContent>
                    {bills.map((bill) => (
                      <SelectItem key={bill.id} value={bill.id}>
                        {bill.consumptionPeriod} - {bill.type.toUpperCase()} - ₹{bill.amount}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                </div>
                {selectedBill && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-slate-800/80 bg-slate-950/80 p-4"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-slate-400">
                          {selectedBill.type} Bill
                        </p>
                        <p className="mt-1 text-2xl font-semibold text-slate-50">
                          ₹{selectedBill.amount.toLocaleString()}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          Due {new Date(selectedBill.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right text-[11px] text-slate-500">
                        <p className="font-mono text-slate-300">{selectedBill.reference}</p>
                        <p className="mt-1 capitalize">{selectedBill.type}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Payment Method</label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upi">UPI</SelectItem>
                    <SelectItem value="debit-card">Debit Card</SelectItem>
                    <SelectItem value="net-banking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={() => {
                  if (!selectedBill) {
                    toast.error('Please select a bill');
                    return;
                  }
                  setShowModal(true);
                }}
                disabled={!selectedBill}
                className="w-full"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Pay with CIVI-ONE Pay
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>All your transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingData ? (
              <div className="flex justify-center py-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-8 h-8 border-4 border-border border-t-primary rounded-full"
                />
              </div>
            ) : payments.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No payments yet</p>
            ) : (
              <div className="space-y-3">
                {payments.map((payment) => (
                  <div
                    key={payment.id}
                    className="p-4 border border-border rounded-lg flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20">
                        <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold capitalize">{payment.department}</p>
                        <p className="text-xs text-muted-foreground">{payment.transactionId}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{payment.amount}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(payment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <PaymentModal
        open={showModal}
        onOpenChange={setShowModal}
        amount={selectedBill?.amount}
        billLabel={
          selectedBill
            ? `${selectedBill.type.toUpperCase()} · ${selectedBill.consumptionPeriod}`
            : undefined
        }
        onConfirm={async (_method, metadata) => handlePayment(metadata)}
      />
    </DashboardLayout>
  );
}
