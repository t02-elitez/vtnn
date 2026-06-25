'use client';

import type { ReactNode } from 'react';
import { AdminShell } from '@presentation/ui/layouts';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // Don't wrap login page in AdminShell
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }
  return <AdminShell>{children}</AdminShell>;
}