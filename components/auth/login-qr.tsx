'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, QrCode, CheckCircle2, Loader2 } from 'lucide-react';
import { User } from '@/lib/types';
import { mockUsers } from '@/lib/mock-data';

interface LoginQRProps {
  onBack: () => void;
  onSuccess: (user: User, token: string) => void;
}

export default function LoginQR({ onBack, onSuccess }: LoginQRProps) {
  const [step, setStep] = useState<'scan' | 'verify'>('scan');
  const [qrData, setQrData] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [scannedUser, setScannedUser] = useState<User | null>(null);

  const handleSimulateQRScan = () => {
    // Simulate QR code scan - in real scenario this would use device camera
    setIsLoading(true);
    setTimeout(() => {
      // Simulate scanning a citizen QR code
      const user = mockUsers.find((u) => u.id === 'citizen-1');
      if (user) {
        setScannedUser(user);
        setStep('verify');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleConfirmQRLogin = async () => {
    if (!scannedUser) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: scannedUser.email, role: scannedUser.role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      toast.success('QR login successful');
      onSuccess(data.data.user, data.data.token);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {step === 'scan' && (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <Button variant="ghost" size="sm" onClick={onBack} className="w-fit -ml-2 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <CardTitle>Scan QR Code</CardTitle>
            <CardDescription>Point your device camera at the kiosk QR code</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 border-2 border-dashed border-border rounded-lg p-8 flex items-center justify-center min-h-[280px]">
              <QrCode className="w-24 h-24 text-muted-foreground/50" />
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleSimulateQRScan}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  'Simulate QR Scan'
                )}
              </Button>

              <Button variant="outline" onClick={onBack} className="w-full">
                Try another method
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              In production, this would use your device's camera
            </p>
          </CardContent>
        </Card>
      )}

      {step === 'verify' && scannedUser && (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStep('scan');
                setScannedUser(null);
              }}
              className="w-fit -ml-2 mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <CardTitle>Confirm Login</CardTitle>
            <CardDescription>QR code scanned successfully</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/20">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
            </div>

            <div className="space-y-3 text-center">
              <p className="font-semibold">{scannedUser.name}</p>
              <p className="text-sm text-muted-foreground capitalize">{scannedUser.role}</p>
            </div>

            <Button
              onClick={handleConfirmQRLogin}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Logging in...' : 'Confirm & Login'}
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                setStep('scan');
                setScannedUser(null);
              }}
              className="w-full"
            >
              Scan different QR
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
