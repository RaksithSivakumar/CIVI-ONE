'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Phone, QrCode, Building2 } from 'lucide-react';
import LoginOTP from '@/components/auth/login-otp';
import LoginQR from '@/components/auth/login-qr';
import RoleSelector from '@/components/auth/role-selector';
import { useAuth } from '@/lib/auth-context';

export default function AuthPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<'method' | 'otp' | 'qr' | 'role'>('method');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<'citizen' | 'officer' | 'admin' | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOTPFlow = async () => {
    if (!email) {
      toast.error('Please enter email');
      return;
    }
    setSelectedRole(null);
    setStep('otp');
  };

  const handleQRFlow = () => {
    setSelectedRole(null);
    setStep('qr');
  };

  const handleRoleSelect = (role: 'citizen' | 'officer' | 'admin') => {
    setSelectedRole(role);
    setStep('role');
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center text-sm text-slate-400">Loading CIVI-ONE…</div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-50"
      suppressHydrationWarning
    >
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[1.1fr_minmax(0,1.1fr)]">
        {/* Left gradient branding */}
        <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-10 py-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1d4ed8_0,transparent_45%),radial-gradient(circle_at_bottom_right,#10b981_0,transparent_45%)] opacity-50" />
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-1 text-xs text-slate-200 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live civic infra observability
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/40 ring-1 ring-white/10">
                  <Building2 className="h-6 w-6 text-emerald-300" />
                </div>
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight">CIVI-ONE</h1>
                  <p className="text-sm text-slate-300">
                    Smart Governance Platform for modern cities.
                  </p>
                </div>
              </div>
              <p className="max-w-md text-sm text-slate-200">
                One pane of glass to orchestrate utilities, complaints and SLA-backed citizen
                services across electricity, gas and municipal departments.
              </p>
            </div>
          </div>
          <div className="relative z-10 mt-10 space-y-3 text-xs text-slate-300">
            <p className="font-medium text-slate-100">GovTech-grade security posture</p>
            <div className="flex gap-3 text-[11px] text-slate-300">
              <span className="rounded-full bg-black/30 px-3 py-1">Aadhaar-ready flows</span>
              <span className="rounded-full bg-black/30 px-3 py-1">
                Role-based dashboards
              </span>
              <span className="rounded-full bg-black/30 px-3 py-1">
                Kiosk & citizen channels
              </span>
            </div>
          </div>
        </div>

        {/* Right glass login card */}
        <div className="flex items-center justify-center px-4 py-10 md:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center justify-between md:hidden">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">CIVI-ONE</p>
                  <p className="text-[11px] text-slate-400">
                    Unified Smart Governance Platform
                  </p>
                </div>
              </div>
            </div>

            <Card className="border border-slate-800/80 bg-slate-950/80 shadow-[0_24px_80px_rgba(15,23,42,0.9)] backdrop-blur-2xl">
              <CardHeader>
                <CardTitle className="text-xl">Sign in to CIVI-ONE</CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Secure access for citizens, officers and administrators.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Main Content */}
                <div>
          {step === 'method' && (
            <div className="grid gap-5 md:grid-cols-2">
              {/* Role Selection Card */}
              <Card className="cursor-pointer border border-slate-800/80 bg-slate-950/80 transition-colors hover:border-emerald-500/60">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 transition-colors">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Select Role</CardTitle>
                      <CardDescription>Choose your role to login</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => handleRoleSelect('citizen')}
                    variant="outline"
                    className="w-full"
                  >
                    Continue as Citizen
                  </Button>
                </CardContent>
              </Card>

              {/* OTP Login Card */}
              <Card className="border border-slate-800/80 bg-slate-950/80 transition-colors hover:border-blue-500/60">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>OTP Login</CardTitle>
                      <CardDescription>Email-based OTP verification</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-950/80"
                  />
                  <Button onClick={handleOTPFlow} className="w-full">
                    Send OTP
                  </Button>
                </CardContent>
              </Card>

              {/* QR Code Login Card */}
              <Card className="border border-slate-800/80 bg-slate-950/80 transition-colors hover:border-accent/60 md:col-span-2">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <QrCode className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <CardTitle>QR Code Login</CardTitle>
                      <CardDescription>Scan QR code on your CIVI-ONE kiosk</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button onClick={handleQRFlow} variant="outline" className="w-full">
                    Open QR Scanner
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {step === 'otp' && (
            <LoginOTP
              email={email}
              onBack={() => {
                setStep('method');
                setEmail('');
              }}
              onSuccess={(user, token) => {
                login(user, token);
                router.push(`/dashboard/${user.role}`);
              }}
            />
          )}

          {step === 'qr' && (
            <LoginQR
              onBack={() => setStep('method')}
              onSuccess={(user, token) => {
                login(user, token);
                router.push(`/dashboard/${user.role}`);
              }}
            />
          )}

          {step === 'role' && selectedRole && (
            <RoleSelector
              role={selectedRole}
              onBack={() => {
                setStep('method');
                setSelectedRole(null);
              }}
              onSuccess={(user, token) => {
                login(user, token);
                router.push(`/dashboard/${user.role}`);
              }}
            />
          )}
        </div>

                {/* Footer Info */}
                <div className="mt-6 space-y-1 text-center text-[11px] text-slate-500">
                  <p>Demo OTP: 123456 · Aadhaar format: XXXX-XXXX-XXXX</p>
                  <p>
                    Sample users: citizen-1@email.com · suresh.officer@electricity.gov.in ·
                    admin@civi-one.gov.in
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
