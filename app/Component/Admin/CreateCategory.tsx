'use client';

import { useState } from 'react';

export default function CreateCategory() {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const slug = name.trim().toLowerCase().replace(/\s+/g, '-');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    if (!name.trim()) {
      setMessage('Category name is required.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name_category: name.trim(),
          icon_category: icon.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || 'Something went wrong.');
        return;
      }

      setMessage('Category created successfully!');
      setName('');
      setIcon('');
    } catch {
      setMessage('Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#100b07] px-6 py-12 text-[#f5eee4]">
      <div className="mx-auto max-w-[1120px]">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-[#e9b936]">CATALOGUE</p>

          <h1 className="mb-3 font-serif text-5xl font-bold">New category</h1>

          <p className="max-w-2xl text-[#a99a8d]">
            Create a new category for your coffee products and organize your menu.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[30px] border border-[#38291e] bg-[#1c130e] p-8"
          >
            <div className="mb-7">
              <label className="mb-3 block text-sm font-semibold">Category name</label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Coffee Beans"
                maxLength={60}
                className="w-full rounded-2xl border border-[#38291e] bg-[#110c08] px-5 py-4 outline-none transition focus:border-[#e9b936]"
              />
            </div>

            <div className="mb-7">
              <label className="mb-3 block text-sm font-semibold">
                Category icon
                <span className="ml-2 text-xs text-[#8c7b6e]">(Optional)</span>
              </label>

              <input
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="e.g. ☕"
                maxLength={1}

                className="w-full rounded-2xl border border-[#38291e] bg-[#110c08] px-5 py-4 outline-none transition focus:border-[#e9b936]"
              />
            </div>

            <div className="mb-8">
              <label className="mb-3 block text-sm font-semibold">Slug preview</label>

              <div className="rounded-2xl border border-[#38291e] bg-[#110c08] px-5 py-4 text-[#a99a8d]">
                {slug || 'category-slug'}
              </div>

              <p className="mt-2 text-xs text-[#806f62]">
                Generated automatically when you submit.
              </p>
            </div>

            {message && <p className="mb-5 text-sm text-[#e9b936]">{message}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#f5c542] py-4 font-bold text-[#17100a] transition hover:bg-[#ffda68] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create category'}
            </button>
          </form>

          {/* Live Preview */}
          <aside className="rounded-[30px] border border-[#38291e] bg-[#1c130e] p-7">
            <p className="mb-6 text-xs font-bold tracking-[0.25em] text-[#b49a7e]">LIVE PREVIEW</p>

            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[25px] border border-[#38291e] bg-[#261a12] p-8 text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#5a4328] bg-[#342317] text-5xl">
                {icon || '☕'}
              </div>

              <h2 className="mb-3 font-serif text-3xl font-bold">{name || 'Category name'}</h2>

              <p className="break-all text-sm text-[#a99a8d]">{slug || 'category-slug'}</p>

              <span className="mt-7 rounded-full border border-[#5a4328] px-5 py-2 text-xs font-bold tracking-widest text-[#e9b936]">
                CATEGORY
              </span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
