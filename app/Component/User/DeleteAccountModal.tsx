'use client';

import { useState, useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import DeleteUser from '../Auth/DeleteUser';

function DeleteAccountModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
      >
        <Trash2 size={17} />
        Delete account
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-coffee-950/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-border bg-popover p-6 text-popover-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X size={18} />
            </button>

            <span className="grid size-11 place-items-center rounded-full bg-destructive/10 text-destructive">
              <Trash2 size={20} />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold">Delete account</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This action cannot be undone. Enter your password to confirm.
            </p>

            <div className="mt-5">
              <DeleteUser />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DeleteAccountModal;
