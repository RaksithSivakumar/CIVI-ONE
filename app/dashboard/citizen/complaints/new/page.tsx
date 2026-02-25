'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ComplaintWizard } from '@/components/complaints/complaint-wizard';

export default function NewComplaintPage() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <DashboardLayout role="citizen">
      <div className="max-w-2xl mx-auto space-y-8">
        <Button asChild variant="ghost" className="-ml-2">
          <Link href="/dashboard/citizen/complaints">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Complaints
          </Link>
        </Button>

        <ComplaintWizard
          initialLocation={user?.address}
          onSubmit={async (payload) => {
            try {
              const response = await fetch('/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  userId: user?.id,
                  userName: user?.name,
                  ...payload,
                }),
              });

              const data = await response.json();

              if (!response.ok) throw new Error(data.error);

              toast.success('Complaint filed successfully');
              toast.info(`Reference: ${data.data.referenceNumber}`);
              return { referenceNumber: data.data.referenceNumber as string };
            } catch (error: any) {
              toast.error(error.message);
              throw error;
            } finally {
              setTimeout(() => {
                router.push('/dashboard/citizen/complaints');
              }, 1600);
            }
          }}
        />
      </div>
    </DashboardLayout>
  );
}
