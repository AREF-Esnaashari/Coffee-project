'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';

export type TProduct = {
  _id: string;
  name: string;
  image: string;
  price: number;
  isAvailable: boolean;
  slug: string;
  description: string;
};

type TProductContext = {
  products: TProduct[];
  loading: boolean;
  error: string;
};

const ProductContext = createContext<TProductContext | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<TProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError('');

        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch products');

        const data = await res.json();

        // فقط فیلدهایی که تو تایپ نوشتی نگه داشته می‌شن
        const picked: TProduct[] = data.map((p: TProduct) => ({
          _id: p._id,
          name: p.name,
          image: p.image,
          price: p.price,
          isAvailable: p.isAvailable,
          slug: p.slug,
          description: p.description,
        }));

        setProducts(picked);
      } catch (err) {
        console.error(err);
        setError('دریافت محصولات با مشکل مواجه شد');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading, error }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error('useProducts must be used inside ProductProvider');
  }

  return context;
}
