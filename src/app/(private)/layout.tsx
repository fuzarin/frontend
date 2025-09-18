'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  const { token, hydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !token) router.replace('/login');
  }, [hydrated, token, router]);

  // Enquanto não hidratou, não renderiza nada (SSR e 1º render do client ficam iguais)
  if (!hydrated) return null;
  if (!token) return null;

  return <DashboardLayout>{children}</DashboardLayout>;
}
