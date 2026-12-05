'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { UploadButton } from '@/lib/upImage/uploadthing';

type Values = {
  name: string;
  price: string;
  description: string;
  image: string;
  isAvailable: boolean;
  category: string;
};

type Props = {
  id: string;
  initial: Values;
  categories: { _id: string; name: string }[];
};

export default function EditProductForm({ id, initial, categories }: Props) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const changes = Object.fromEntries(
    Object.entries(form).filter(([k, v]) => v !== initial[k as keyof Values])
  );
  const isDirty = Object.keys(changes).length > 0;

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...changes,
          ...('price' in changes && { price: Number(form.price) }),
        }),
      });

      if (res.status === 404) {
        alert('This product no longer exists');
      } else if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message ?? 'Update failed');
      }

      router.push('/admin/ProductMangementAdmin');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-4">
      <input
        required
        value={form.name}
        placeholder="Name"
        onChange={(e) => update('name', e.target.value)}
      />

      <input
        required
        type="number"
        min="0"
        value={form.price}
        placeholder="Price"
        onChange={(e) => update('price', e.target.value)}
      />

      <textarea
        value={form.description}
        placeholder="Description"
        onChange={(e) => update('description', e.target.value)}
      />

      <select required value={form.category} onChange={(e) => update('category', e.target.value)}>
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>

      <label>
        <input
          type="checkbox"
          checked={form.isAvailable}
          onChange={(e) => update('isAvailable', e.target.checked)}
        />
        Available
      </label>

      {form.image && <img src={form.image} alt={form.name} width={120} />}
      <div>
        {form.image && <img src={form.image} alt={form.name} width={120} />}

        <UploadButton
          endpoint="productImage"
          onClientUploadComplete={(res) => {
            update('image', res[0].ufsUrl);
            setError('');
          }}
          onUploadError={(error: Error) => {
            setError(error.message);
          }}
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={!isDirty || saving}>
        {saving ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}
