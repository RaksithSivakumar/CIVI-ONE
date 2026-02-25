'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User } from '@/lib/types';

export default function AdminUsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch('/api/users');
      const data = await res.json();
      setUsers(data.data || []);
    };
    fetchUsers();
  }, []);

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Directory</h1>
          <p className="text-sm text-muted-foreground">
            All CIVI-ONE users across citizen, officer and admin roles.
          </p>
        </div>

        <Card className="border-slate-800/80 bg-slate-950/80">
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>Role distribution and key metadata.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[420px]">
              <div className="min-w-full divide-y divide-slate-800/70 text-xs">
                <div className="grid grid-cols-[1.6fr_1.4fr_auto] gap-4 px-4 py-2.5 text-[11px] font-medium text-slate-400">
                  <span>Name / Email</span>
                  <span>Address / Aadhaar</span>
                  <span className="text-right">Role</span>
                </div>
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="grid grid-cols-[1.6fr_1.4fr_auto] gap-4 px-4 py-3 text-xs hover:bg-slate-900/60"
                  >
                    <div>
                      <p className="font-medium text-slate-100">{u.name}</p>
                      <p className="text-[11px] text-slate-400">{u.email}</p>
                    </div>
                    <div>
                      <p className="truncate text-[11px] text-slate-400">{u.address}</p>
                      <p className="mt-1 text-[11px] text-slate-500">Aadhaar: {u.aadhaar}</p>
                    </div>
                    <div className="flex items-center justify-end">
                      <Badge className="border-slate-700/80 bg-slate-900/80 text-[10px] capitalize">
                        {u.role}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

