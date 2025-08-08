'use client';

import { SignupPage } from '@/components/pages/auth/SignupPage';
import { ClientOnly } from '@/components/ClientOnly';

export default function Signup() {
  return (
    <ClientOnly
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      }
    >
      <SignupPage />
    </ClientOnly>
  );
}
