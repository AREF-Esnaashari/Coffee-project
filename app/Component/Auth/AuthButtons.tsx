'use client';

import Link from 'next/link';
import React, { useState, useRef, useEffect } from 'react';
import { LayoutDashboard, LogIn, UserPlus } from 'lucide-react';
import Avatar from '../User/Avatar';
import Logout from './Logout';
import DeleteAccountModal from '../User/DeleteAccountModal';

const itemClass =
  'flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-popover-foreground transition-colors hover:bg-secondary hover:text-foreground';

function AuthButtons({ user }: { user: string | null }) {
  const [showModal, setShowModal] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowModal(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label="Account menu"
        aria-expanded={showModal}
        onClick={() => setShowModal((prev) => !prev)}
        className="grid cursor-pointer place-items-center rounded-full ring-1 ring-border transition hover:ring-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {user ? (
          <Avatar name={user} />
        ) : (
          <span className="grid size-10 place-items-center rounded-full bg-secondary text-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </span>
        )}
      </button>

      <div
        className={`absolute right-0 top-full z-50 mt-3 w-56 origin-top-right rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-2xl transition-all duration-200 ${
          showModal ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
        }`}
      >
        <span className="absolute -top-1.5 right-5 size-3 rotate-45 rounded-sm border-l border-t border-border bg-popover" />

        {user ? (
          <ul className="flex flex-col gap-0.5">
            <li>
              <Link href="/dashboard" className={itemClass}>
                <LayoutDashboard size={17} className="text-gold" />
                Dashboard
              </Link>
            </li>
            <li>
              <Logout />
            </li>
            <li className="mt-1 border-t border-border pt-1">
              <DeleteAccountModal />
            </li>
          </ul>
        ) : (
          <ul className="flex flex-col gap-0.5">
            <li>
              <Link href="/signin" className={itemClass}>
                <LogIn size={17} className="text-gold" />
                Sign in
              </Link>
            </li>
            <li>
              <Link href="/register" className={itemClass}>
                <UserPlus size={17} className="text-gold" />
                Sign up
              </Link>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default AuthButtons;
