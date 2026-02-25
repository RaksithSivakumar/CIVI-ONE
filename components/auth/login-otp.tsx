'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { User } from '@/lib/types';
import { mockUsers } from '@/lib/mock-data';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

interface LoginOTPProps {
  email: string;
  onBack: () => void;
  onSuccess: (user: User, token: string) => void;
}

export default function LoginOTP({ email, onBack, onSuccess }: LoginOTPProps) {
  const [step, setStep] = useState<'verify' | 'role'>('verify');
  const [otp, setOtp] = useState('');
  const [selectedRole, setSelectedRole] = useState<'citizen' | 'officer' | 'admin' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'OTP verification failed');
      }

      toast.success('OTP verified successfully');
      setStep('role');
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelect = async (role: 'citizen' | 'officer' | 'admin') => {
    setSelectedRole(role);
    setIsLoading(true);
    setError('');

    try {
      // Find user with this email and role
      const user = mockUsers.find((u) => u.email === email && u.role === role);

      if (!user) {
        throw new Error('No account found with this email and role combination');
      }

      // Simulate login
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      toast.success('Login successful');
      onSuccess(data.data.user, data.data.token);
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {step === 'verify' && (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <Button variant="ghost" size="sm" onClick={onBack} className="w-fit -ml-2 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <CardTitle>Enter OTP</CardTitle>
            <CardDescription>
              We've sent a code to <span className="font-semibold text-foreground">{email}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-2">
                <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  6-Digit OTP
                </label>
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  render={({ slots }) => (
                    <InputOTPGroup className="gap-2">
                      {slots.map((slot, index) => (
                        <InputOTPSlot key={index} {...slot} className="w-12 h-12 text-lg" />
                      ))}
                    </InputOTPGroup>
                  )}
                />
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Demo OTP: <span className="font-mono font-semibold text-foreground">123456</span>
              </p>
            </div>

            <Button
              onClick={handleVerifyOTP}
              disabled={isLoading || otp.length !== 6}
              className="w-full"
            >
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </Button>

            <Button variant="outline" onClick={onBack} className="w-full">
              Try different method
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 'role' && (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStep('verify');
                setOtp('');
                setError('');
              }}
              className="w-fit -ml-2 mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <CardTitle>Select Role</CardTitle>
            <CardDescription>Choose your role in CIVI-ONE</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {['citizen', 'officer', 'admin'].map((role) => (
              <Button
                key={role}
                variant="outline"
                onClick={() => handleRoleSelect(role as 'citizen' | 'officer' | 'admin')}
                disabled={isLoading}
                className="w-full justify-start capitalize"
              >
                {isLoading && selectedRole === role && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {role}
              </Button>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
