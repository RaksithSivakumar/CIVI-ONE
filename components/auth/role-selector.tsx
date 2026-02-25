'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { User } from '@/lib/types';
import { mockUsers } from '@/lib/mock-data';

interface RoleSelectorProps {
  role: 'citizen' | 'officer' | 'admin';
  onBack: () => void;
  onSuccess: (user: User, token: string) => void;
}

export default function RoleSelector({ role, onBack, onSuccess }: RoleSelectorProps) {
  const [step, setStep] = useState<'aadhaar' | 'password' | 'loading'>('aadhaar');
  const [aadhaar, setAadhaar] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAadhaarVerify = async () => {
    if (!aadhaar) {
      setError('Please enter Aadhaar number');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-aadhaar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aadhaar }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Aadhaar verification failed');
      }

      toast.success('Aadhaar verified');
      setStep('password');
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!password) {
      setError('Please enter password');
      return;
    }

    setStep('loading');
    setIsLoading(true);
    setError('');

    try {
      // Find user with this aadhaar and role
      const user = mockUsers.find((u) => u.aadhaar === aadhaar && u.role === role);

      if (!user) {
        throw new Error('No account found with this Aadhaar and role');
      }

      // Simulate password check (in production this would be secure)
      if (password !== 'password123' && password !== '123456') {
        throw new Error('Invalid password');
      }

      // Simulate login
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, role }),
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
      setStep('password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {(step === 'aadhaar' || step === 'password') && (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <Button variant="ghost" size="sm" onClick={onBack} className="w-fit -ml-2 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <CardTitle className="capitalize">{role} Login</CardTitle>
            <CardDescription>
              {step === 'aadhaar'
                ? 'Enter your Aadhaar number for verification'
                : 'Enter your password to complete login'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-2">
                <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {step === 'aadhaar' && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Aadhaar Number</label>
                  <Input
                    placeholder="XXXX-XXXX-XXXX"
                    value={aadhaar}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.length >= 4) val = val.slice(0, 4) + '-' + val.slice(4);
                      if (val.length >= 9) val = val.slice(0, 9) + '-' + val.slice(9, 12);
                      setAadhaar(val);
                      setError('');
                    }}
                    maxLength={14}
                    className="bg-background"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Demo: Try any valid format like 1234-5678-9012
                  </p>
                </div>

                <Button
                  onClick={handleAadhaarVerify}
                  disabled={isLoading || aadhaar.length < 14}
                  className="w-full"
                >
                  {isLoading ? 'Verifying...' : 'Verify Aadhaar'}
                </Button>
              </div>
            )}

            {step === 'password' && (
              <div className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg text-sm">
                  <p className="font-semibold mb-1">Demo Credentials</p>
                  <p className="text-xs text-muted-foreground">
                    Password: <span className="font-mono">password123</span> or{' '}
                    <span className="font-mono">123456</span>
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Password</label>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    className="bg-background"
                  />
                </div>

                <Button
                  onClick={handleLogin}
                  disabled={isLoading || !password}
                  className="w-full"
                >
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => {
                    setStep('aadhaar');
                    setPassword('');
                  }}
                  className="w-full"
                >
                  Change Aadhaar
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {step === 'loading' && (
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-12 pb-12 flex flex-col items-center justify-center gap-6">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <div className="text-center">
              <p className="font-semibold">Authenticating...</p>
              <p className="text-sm text-muted-foreground mt-1">
                Verifying your credentials securely
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
