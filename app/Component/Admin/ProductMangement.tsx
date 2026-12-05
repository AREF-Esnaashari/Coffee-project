'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';

interface Product {
  _id: string;
  name: string;
  image: string;
  price: number;
  isAvailable: boolean;
  slug: string;
  description: string;
  category: string;
}

export default function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await fetch('/api/products');

        if (!res.ok) {
          throw new Error('Failed to fetch products.');
        }

        const data = await res.json();
        setProducts(data);
      } catch {
        setError('Could not load products.');
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [products]);

  async function deleteHandler(id: string) {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      setLoading(true);
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message ?? 'Delete failed');
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'Delete failed');
    } finally {
      setLoading(false);
    }
  }
  async function handleMangement(id: string) {
    router.push(`/admin/ProductMangementAdmin/${id}`);
  }
  return (
    <main className="min-h-screen bg-[#100b07] px-6 py-10 text-[#f5eee4]">
      <div className="mx-auto max-w-[1250px]">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.3em] text-[#e9b936]">CATALOGUE</p>

            <h1 className="font-serif text-4xl font-bold md:text-5xl">Product Management</h1>

            <p className="mt-3 text-sm text-[#a99a8d]">
              Manage your products and keep your menu organized.
            </p>
          </div>

          <div className="rounded-2xl border border-[#38291e] bg-[#1c130e] px-5 py-3">
            <p className="text-xs text-[#a99a8d]">Total Products</p>
            <p className="mt-1 text-2xl font-bold text-[#e9b936]">{products.length}</p>
          </div>
        </div>

        {/* Loading */}
        {loading && <p className="py-20 text-center text-[#a99a8d]">Loading products...</p>}

        {/* Error */}
        {!loading && error && <p className="py-20 text-center text-red-400">{error}</p>}

        {/* Empty */}
        {!loading && !error && products.length === 0 && (
          <p className="py-20 text-center text-[#a99a8d]">No products found.</p>
        )}

        {/* Products Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product._id}
                className="relative overflow-visible rounded-[24px] border border-[#38291e] bg-[#1c130e] p-4 transition hover:border-[#74532b]"
              >
                {/* Image */}
                <div className="relative mb-4 flex h-44 items-center justify-center overflow-hidden rounded-[18px] bg-[#261a12]">
                  {product.image?.startsWith('https://') || product.image?.startsWith('http://') ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized
                      className="object-contain p-3"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : (
                    <div className="text-5xl text-[#806f62]">☕</div>
                  )}

                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold ${
                      product.isAvailable
                        ? 'bg-[#26351f] text-[#a9d48b]'
                        : 'bg-[#44251f] text-[#e6a18d]'
                    }`}
                  >
                    {product.isAvailable ? 'AVAILABLE' : 'UNAVAILABLE'}
                  </span>
                </div>

                {/* Product Info */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate font-serif text-xl font-bold">{product.name}</h2>

                    <p className="mt-1 truncate text-xs text-[#8f7e70]">{product.slug}</p>
                  </div>

                  {/* Three Dots */}
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveMenu(activeMenu === product._id ? null : product._id)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#493525] text-xl text-[#c5b4a3] transition hover:bg-[#342317] hover:text-[#e9b936]"
                      aria-label="Product options"
                    >
                      ⋮
                    </button>

                    {activeMenu === product._id && (
                      <div className="absolute right-0 top-11 z-20 w-44 overflow-hidden rounded-xl border border-[#493525] bg-[#241810] p-1 shadow-xl">
                        <button
                          type="button"
                          className="w-full rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-[#3a291b]"
                          onClick={() => handleMangement(product._id)}
                        >
                          Edit Product
                        </button>

                        <button
                          type="button"
                          className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-red-400 transition hover:bg-[#3a211b]"
                          onClick={() => deleteHandler(product._id)}
                        >
                          Delete Product
                        </button>

                        <button
                          type="button"
                          className="w-full rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-[#3a291b]"
                        >
                          {product.isAvailable ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-center justify-between border-t border-[#38291e] pt-4">
                  <span className="text-xs text-[#a99a8d]">Product price</span>

                  <span className="font-bold text-[#e9b936]">
                    {product.price.toLocaleString('en-US')} Toman
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
