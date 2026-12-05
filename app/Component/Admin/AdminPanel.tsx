'use client';

import React, { useState } from 'react';
import { authClient } from '@/lib/auth/auth-client';
import { Check, RefreshCw, ShieldCheck, UserCog, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

type UserRow = {
  id: string;
  name: string;
  email: string;
  role?: string | null;
};

export default function AdminPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [userId, setUserId] = useState('');
  const [message, setMessage] = useState('');

  async function loadUsers() {
    setMessage('');

    const { data, error } = await authClient.admin.listUsers({
      query: { limit: 0 },
    });

    if (error) {
      setMessage(error.message ?? 'Could not load the user list');
      return;
    }
    setUsers(data?.users ?? []);
  }

  async function makeAdmin(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    const { error } = await authClient.admin.setRole({
      userId: userId.trim(),
      role: 'admin',
    });
    if (error) {
      setMessage(error.message ?? 'Could not update the role');
      return;
    }
    setMessage('Role updated successfully');
    setUserId('');
    loadUsers();
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-accent text-sm tracking-[0.3em] text-coffee-600 dark:text-gold">
            PEOPLE
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Users &amp; roles
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Load the account list, review roles and promote a teammate to administrator.
          </p>
        </div>

        <button
          type="button"
          onClick={loadUsers}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950"
        >
          <RefreshCw size={16} />
          Load users
        </button>
      </div>

      {message ? (
        <p
          role="status"
          className="mt-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm font-medium text-foreground"
        >
          {message}
        </p>
      ) : null}

      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        {users.length === 0 ? (
          <div className="grid place-items-center px-6 py-16 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-secondary text-coffee-600 dark:text-gold">
              <Users size={24} />
            </span>
            <p className="mt-4 font-display text-lg font-bold">No users loaded yet</p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Press “Load users” to fetch every account from the database.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {users.map((u) => (
              <li
                key={u.id}
                className="flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-secondary/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-coffee-600 font-display text-sm font-bold text-coffee-950">
                  {u.name?.at(0)?.toUpperCase() ?? '?'}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-semibold text-foreground">{u.name}</p>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                        u.role === 'admin'
                          ? 'bg-gold text-coffee-950'
                          : 'bg-secondary text-muted-foreground'
                      )}
                    >
                      {u.role === 'admin' && <ShieldCheck size={11} />}
                      {u.role ?? 'user'}
                    </span>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">{u.email}</p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground/70">{u.id}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setUserId(u.id)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-xs font-semibold transition-colors hover:border-gold hover:text-gold"
                >
                  <Check size={13} />
                  Select
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 rounded-3xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-secondary text-coffee-600 dark:text-gold">
            <UserCog size={19} />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold">Promote to admin</h2>
            <p className="text-sm text-muted-foreground">
              Pick a user above or paste their ID, then submit.
            </p>
          </div>
        </div>

        <form onSubmit={makeAdmin} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="User ID"
            className="h-11 min-w-0 flex-1 rounded-xl border border-input bg-background px-4 font-mono text-sm outline-none transition-colors placeholder:font-sans placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
          <button
            type="submit"
            disabled={!userId.trim()}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Make admin
          </button>
        </form>
      </div>
    </div>
  );
}
