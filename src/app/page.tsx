'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { LoginPage } from '@/components/pages/auth/LoginPage';
import { Layout } from '@/components/layout/Layout';
import { DashboardPage } from '@/components/pages/dashboard/DashboardPage';
import { ClientOnly } from '@/components/ClientOnly';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAppStore();

  useEffect(() => {
    // Redirect to dashboard if authenticated
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  return (
    <ClientOnly
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      }
    >
      {!isAuthenticated ? (
        <LoginPage />
      ) : (
        <Layout>
          <DashboardPage />
        </Layout>
      )}
    </ClientOnly>
  );
}
