'use client';

import { Layout } from '@/components/layout/Layout';
import { AnalyticsPage } from '@/components/pages/analytics/AnalyticsPage';
import { ClientOnly } from '@/components/ClientOnly';

export default function Analytics() {
  return (
    <ClientOnly
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      }
    >
      <Layout>
        <AnalyticsPage />
      </Layout>
    </ClientOnly>
  );
}
