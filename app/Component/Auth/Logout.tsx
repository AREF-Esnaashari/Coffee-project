'use client';

import { authClient } from '@/lib/auth/auth-client';
import { useRouter } from 'next/navigation';
import React from 'react';
import { LogOut } from 'lucide-react';

function Logout() {
  const router = useRouter();

  return (
    <button
      type="button"
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-popover-foreground transition-colors hover:bg-secondary hover:text-foreground"
      onClick={async () => {
        const rez = await authClient.signOut();
        if (rez) router.refresh();
      }}
    >
      <LogOut size={17} className="text-gold" />
      Logout
    </button>
  );
}

export default Logout;
