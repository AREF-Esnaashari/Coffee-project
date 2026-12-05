'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/auth-client';

function DeleteUser() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await authClient.deleteUser({ password });

    setLoading(false);

    if (error) {
      setError(error.message ?? 'Something went wrong');
      return;
    }

    router.push('/');
    router.refresh();
  };

  return (
    <form onSubmit={handleDelete} className="flex flex-col gap-4">
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoComplete="current-password"
        className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-destructive focus:ring-2 focus:ring-destructive/25"
      />
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-destructive px-5 text-sm font-semibold text-destructive-foreground transition-colors hover:bg-destructive/90 disabled:opacity-60"
      >
        {loading ? 'Deleting...' : 'Delete account'}
      </button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}

export default DeleteUser;
