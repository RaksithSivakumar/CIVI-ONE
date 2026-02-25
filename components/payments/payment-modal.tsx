import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { GradientButton } from '@/components/ui/gradient-button';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CheckCircle2, CreditCard, Loader2, Smartphone, Building2 } from 'lucide-react';

type PaymentMethod = 'upi' | 'debit-card' | 'net-banking';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount?: number;
  billLabel?: string;
  onConfirm: (method: PaymentMethod, metadata: Record<string, any>) => Promise<string>;
};

export function PaymentModal({ open, onOpenChange, amount, billLabel, onConfirm }: Props) {
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [processing, setProcessing] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [upiId, setUpiId] = useState('');

  const handlePay = async () => {
    if (!amount) return;
    setProcessing(true);
    try {
      const txId = await onConfirm(method, {
        cardNumber: cardNumber.slice(-4),
        cardName,
        upiId,
      });
      setSuccessId(txId);
    } finally {
      setProcessing(false);
    }
  };

  const resetState = () => {
    setProcessing(false);
    setSuccessId(null);
    setCardNumber('');
    setCardName('');
    setUpiId('');
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          resetState();
        }
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-w-md overflow-hidden border-slate-800/70 bg-slate-950/90 p-0 shadow-[0_24px_80px_rgba(15,23,42,0.95)] backdrop-blur-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1d4ed8_0,transparent_45%),radial-gradient(circle_at_bottom_right,#10b981_0,transparent_50%)] opacity-40" />
        <div className="relative z-10 p-6 pb-4">
          <DialogHeader className="space-y-3">
            <DialogTitle className="flex items-center gap-2 text-lg">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 ring-1 ring-slate-700/70">
                <CreditCard className="h-4 w-4 text-emerald-400" />
              </span>
              Smart Bill Payment
            </DialogTitle>
            <DialogDescription className="flex flex-col gap-1 text-xs text-slate-300">
              <span>Secure, PCI-compliant payment rail similar to Stripe.</span>
              {amount && (
                <span className="text-[11px] text-slate-400">
                  You are paying{' '}
                  <span className="font-semibold text-emerald-300">
                    ₹{amount.toLocaleString()}
                  </span>{' '}
                  {billLabel && (
                    <>
                      for <span className="font-medium text-slate-200">{billLabel}</span>
                    </>
                  )}
                  .
                </span>
              )}
            </DialogDescription>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {!successId ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="mt-4 space-y-4"
              >
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <PaymentMethodCard
                    label="UPI"
                    description="Instant UPI collect"
                    icon={<Smartphone className="h-4 w-4" />}
                    active={method === 'upi'}
                    onClick={() => setMethod('upi')}
                  />
                  <PaymentMethodCard
                    label="Card"
                    description="Visa / RuPay"
                    icon={<CreditCard className="h-4 w-4" />}
                    active={method === 'debit-card'}
                    onClick={() => setMethod('debit-card')}
                  />
                  <PaymentMethodCard
                    label="NetBanking"
                    description="Major banks"
                    icon={<Building2 className="h-4 w-4" />}
                    active={method === 'net-banking'}
                    onClick={() => setMethod('net-banking')}
                  />
                </div>

                <div className="space-y-3 rounded-xl border border-slate-800/80 bg-slate-950/80 p-3 text-xs">
                  {method === 'upi' && (
                    <>
                      <div className="space-y-1">
                        <label className="text-[11px] font-medium text-slate-300">
                          UPI ID
                        </label>
                        <Input
                          placeholder="name@upi"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="h-8 bg-slate-900/80 text-xs"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        We will initiate a collect request to this VPA. Approve in your UPI app to
                        complete payment.
                      </p>
                    </>
                  )}
                  {method === 'debit-card' && (
                    <div className="grid grid-cols-1 gap-2">
                      <div className="space-y-1">
                        <label className="text-[11px] font-medium text-slate-300">
                          Card Number
                        </label>
                        <Input
                          placeholder="••••  ••••  ••••  4521"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="h-8 bg-slate-900/80 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-medium text-slate-300">
                          Name on Card
                        </label>
                        <Input
                          placeholder="Citizen Name"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="h-8 bg-slate-900/80 text-xs"
                        />
                      </div>
                    </div>
                  )}
                  {method === 'net-banking' && (
                    <div className="space-y-2">
                      <label className="text-[11px] font-medium text-slate-300">
                        Bank
                      </label>
                      <select className="h-8 w-full rounded-md border border-slate-800 bg-slate-900/80 px-2 text-xs text-slate-100 outline-none">
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>State Bank of India</option>
                        <option>Axis Bank</option>
                      </select>
                      <p className="text-[11px] text-slate-500">
                        You will be securely redirected to your bank&apos;s interface.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-4 space-y-3 text-center text-xs"
              >
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15"
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full border border-emerald-500/40"
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ repeat: Infinity, duration: 1.8 }}
                    />
                    <CheckCircle2 className="h-7 w-7 text-emerald-400" />
                  </motion.div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-50">
                    Payment Successful
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Your transaction has been recorded against this civic account.
                  </p>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <Badge className="border-emerald-500/40 bg-emerald-500/10 text-[10px] font-mono text-emerald-200">
                    TXN · {successId}
                  </Badge>
                  {amount && (
                    <p className="text-xs font-medium text-emerald-200">
                      ₹{amount.toLocaleString()} settled
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <DialogFooter className="relative z-10 border-t border-slate-800/80 bg-slate-950/80 px-6 py-3">
          {!successId ? (
            <>
              <Button
                type="button"
                variant="outline"
                className="h-8 text-xs"
                onClick={() => onOpenChange(false)}
                disabled={processing}
              >
                Cancel
              </Button>
              <GradientButton
                type="button"
                className="h-8 px-4 text-xs"
                onClick={handlePay}
                disabled={processing || !amount}
              >
                {processing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-3.5 w-3.5" />
                    Pay ₹{amount?.toLocaleString()}
                  </>
                )}
              </GradientButton>
            </>
          ) : (
            <div className="flex w-full items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-8 text-xs"
                onClick={() => {
                  onOpenChange(false);
                  resetState();
                }}
              >
                Close
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

type PaymentMethodCardProps = {
  label: string;
  description: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
};

function PaymentMethodCard({ label, description, icon, active, onClick }: PaymentMethodCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group flex flex-col items-start gap-1 rounded-xl border px-2.5 py-2 text-left text-[11px] transition-all',
        'bg-slate-950/70 hover:bg-slate-900/80 hover:border-slate-500/70',
        active
          ? 'border-emerald-400/80 shadow-[0_0_0_1px_rgba(16,185,129,0.7),0_22px_55px_rgba(15,118,110,0.4)]'
          : 'border-slate-800/80',
      )}
    >
      <div className="inline-flex items-center gap-1.5">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-900/80 text-[11px] text-slate-200">
          {icon}
        </span>
        <span className="font-medium text-slate-100">{label}</span>
      </div>
      <p className="line-clamp-2 text-[10px] text-slate-500">{description}</p>
    </button>
  );
}

