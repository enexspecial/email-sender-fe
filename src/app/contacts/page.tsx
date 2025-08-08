'use client';

import { Layout } from '@/components/layout/Layout';
import { ContactsPage } from '@/components/pages/contacts/ContactsPage';
import { ClientOnly } from '@/components/ClientOnly';

export default function Contacts() {
  return (
    <ClientOnly
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      }
    >
      <Layout>
        <ContactsPage />
      </Layout>
    </ClientOnly>
  );
}
