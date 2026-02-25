'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  Database,
  Globe,
  Lock,
  Settings,
  Zap,
  ArrowRight,
  Building2,
} from 'lucide-react';
import Link from 'next/link';

export default function ArchitecturePage() {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">System Architecture</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            CIVI-ONE: Unified Smart Governance Platform
          </p>
        </motion.div>

        {/* Architecture Overview */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Layer 1: Frontend */}
          <motion.div variants={itemVariants}>
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Frontend Layer
                </CardTitle>
                <CardDescription>User-facing applications and interfaces</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Technology</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• Next.js 14 (App Router)</li>
                      <li>• React 19.2</li>
                      <li>• TypeScript</li>
                      <li>• Tailwind CSS 4.2</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Components</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• ShadCN UI</li>
                      <li>• Framer Motion</li>
                      <li>• Recharts</li>
                      <li>• React Hook Form</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Pages</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• Auth Portal</li>
                      <li>• Citizen Dashboard</li>
                      <li>• Officer Dashboard</li>
                      <li>• Admin Dashboard</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Layer 2: State Management & Business Logic */}
          <motion.div variants={itemVariants}>
            <Card className="border-l-4 border-l-accent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  State & Logic Layer
                </CardTitle>
                <CardDescription>Application state and business logic</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">State Management</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• React Context (Auth)</li>
                      <li>• Hooks (useState, useEffect)</li>
                      <li>• localStorage Persistence</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Business Logic</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• Authentication Flow</li>
                      <li>• Data Filtering & Sorting</li>
                      <li>• Role-Based Access</li>
                      <li>• Payment Processing</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Layer 3: API Layer */}
          <motion.div variants={itemVariants}>
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  API Layer
                </CardTitle>
                <CardDescription>Backend API routes and endpoints</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Authentication</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• /api/auth/login</li>
                      <li>• /api/auth/verify-otp</li>
                      <li>• /api/auth/verify-aadhaar</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Resources</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• /api/bills</li>
                      <li>• /api/complaints</li>
                      <li>• /api/payments</li>
                      <li>• /api/users</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Methods</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• GET: Retrieve data</li>
                      <li>• POST: Create/Process</li>
                      <li>• 500-1500ms delay</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Layer 4: Security */}
          <motion.div variants={itemVariants}>
            <Card className="border-l-4 border-l-orange-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5" />
                  Security Layer
                </CardTitle>
                <CardDescription>Authentication and authorization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Authentication</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• JWT Tokens</li>
                      <li>• 24h Expiration</li>
                      <li>• HTTP-only Cookies</li>
                      <li>• Secure Flag</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Authorization</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• Role-Based Access</li>
                      <li>• Protected Routes</li>
                      <li>• User Isolation</li>
                      <li>• Permission Checks</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Validation</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• Input Validation</li>
                      <li>• Email Verification</li>
                      <li>• Aadhaar Format</li>
                      <li>• OTP Verification</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Layer 5: Data */}
          <motion.div variants={itemVariants}>
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  Data Layer
                </CardTitle>
                <CardDescription>Data storage and management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">Current (Mock)</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• In-Memory JSON</li>
                      <li>• 26+ Users</li>
                      <li>• 12+ Bills</li>
                      <li>• 5+ Complaints</li>
                      <li>• 3+ Payments</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-sm mb-2">For Production</p>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• MongoDB</li>
                      <li>• PostgreSQL</li>
                      <li>• Prisma ORM</li>
                      <li>• Redis Cache</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* System Flow */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Data Flow</CardTitle>
                <CardDescription>How requests flow through the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      step: 1,
                      title: 'User Interaction',
                      desc: 'User interacts with React component',
                    },
                    {
                      step: 2,
                      title: 'State Update',
                      desc: 'Component updates React Context or state',
                    },
                    {
                      step: 3,
                      title: 'API Call',
                      desc: 'fetch() sends request to Next.js API route',
                    },
                    {
                      step: 4,
                      title: 'Server Processing',
                      desc: 'API route validates and processes request',
                    },
                    {
                      step: 5,
                      title: 'Data Access',
                      desc: 'Query or update mock data store',
                    },
                    {
                      step: 6,
                      title: 'Response',
                      desc: 'API returns JSON response to client',
                    },
                    {
                      step: 7,
                      title: 'UI Update',
                      desc: 'Component updates with new data',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      {idx < 6 && <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* User Roles & Permissions */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Role-Based Architecture</CardTitle>
                <CardDescription>User roles and their permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    {
                      role: 'Citizen',
                      permissions: [
                        'View bills',
                        'Pay bills',
                        'File complaints',
                        'Track requests',
                        'Download receipts',
                        'View history',
                      ],
                    },
                    {
                      role: 'Officer',
                      permissions: [
                        'View assigned complaints',
                        'Update status',
                        'Add remarks',
                        'View documents',
                        'Department dashboard',
                      ],
                    },
                    {
                      role: 'Admin',
                      permissions: [
                        'View all data',
                        'Analytics dashboard',
                        'User management',
                        'System monitoring',
                        'Payment logs',
                        'Audit trail',
                      ],
                    },
                  ].map((item) => (
                    <div key={item.role} className="p-4 border border-border rounded-lg">
                      <p className="font-semibold mb-3">{item.role}</p>
                      <ul className="space-y-2">
                        {item.permissions.map((perm, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                            <p className="text-xs text-muted-foreground">{perm}</p>
                          </div>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Integration Points */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Integration Points (Future)</CardTitle>
                <CardDescription>Third-party services ready for integration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { service: 'Payment Gateway', example: 'Razorpay / PayU' },
                    { service: 'SMS Notifications', example: 'Twilio / AWS SNS' },
                    { service: 'Email Service', example: 'SendGrid / AWS SES' },
                    { service: 'File Storage', example: 'AWS S3 / Vercel Blob' },
                    { service: 'Aadhaar eKYC', example: 'Government API' },
                    { service: 'Database', example: 'MongoDB / PostgreSQL' },
                  ].map((item) => (
                    <div key={item.service} className="p-4 border border-border rounded-lg">
                      <p className="font-semibold text-sm mb-1">{item.service}</p>
                      <p className="text-xs text-muted-foreground">{item.example}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Performance Metrics */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { metric: 'First Load', value: '2-3s', icon: '⚡' },
                    { metric: 'Page Nav', value: '<500ms', icon: '🔄' },
                    { metric: 'API Response', value: '500-1500ms', icon: '🌐' },
                    { metric: 'Animations', value: '60fps', icon: '✨' },
                  ].map((item) => (
                    <div key={item.metric} className="p-4 bg-muted rounded-lg text-center">
                      <p className="text-2xl mb-2">{item.icon}</p>
                      <p className="font-semibold text-sm">{item.metric}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <Button asChild size="lg">
              <Link href="/auth">Go to Dashboard</Link>
            </Button>
            <p className="text-xs text-muted-foreground">
              See this architecture in action by logging in
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
