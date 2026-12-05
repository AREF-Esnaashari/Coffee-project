'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Notfound from './not-found';
import Image from 'next/image';

type Product = {
  _id: string;
  name: string;
  image: string;
  price: number;
  isAvailable: boolean;
  slug: string;
  description: string;
  category: string;
};

function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProduct() {
      try {
        const { slug } = await params;

        const res = await fetch(`/api/products/${slug}`);

        if (res.status === 404) {
          setIsNotFound(true);
          return;
        }

        if (!res.ok) {
          throw new Error('Failed to fetch product');
        }

        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [params]);

  if (isNotFound) return <Notfound />;

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#0b0b0b] text-white">
        <p className="text-gray-400 animate-pulse">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col gap-4 items-center justify-center bg-[#0b0b0b] text-white">
        <p className="text-red-400">{error || 'Product not found'}</p>
        <Link href="/products" className="text-yellow-400 hover:underline">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white px-5 py-12">
      <div className="max-w-6xl mx-auto">
        <Link href="/products" className="text-sm text-gray-400 hover:text-yellow-400 transition">
          ← Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-10">
          {/* Product Image */}
          <div className="bg-[#151515] rounded-3xl overflow-hidden flex items-center justify-center min-h-[400px]">
            {product.image.startsWith('http') || product.image.startsWith('/') ? (
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full max-h-[500px] object-contain p-8"
              />
            ) : (
              <div className="text-gray-600 text-sm">Product image unavailable</div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <span className="text-yellow-400 text-sm font-semibold mb-4">Featured Product</span>

            <h1 className="text-4xl font-bold mb-6">{product.name}</h1>

            <p className="text-gray-400 leading-8 mb-8">{product.description}</p>

            <div className="border-y border-white/10 py-6 mb-8">
              <p className="text-gray-500 text-sm mb-2">Price</p>

              <p className="text-3xl font-bold text-yellow-400">
                {new Intl.NumberFormat('en-US').format(product.price)}
              </p>
            </div>

            <div className="flex items-center gap-2 mb-8">
              <span
                className={`w-2 h-2 rounded-full ${
                  product.isAvailable ? 'bg-green-400' : 'bg-red-400'
                }`}
              />

              <span className="text-sm text-gray-300">
                {product.isAvailable ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <button
              disabled={!product.isAvailable}
              className="w-full py-4 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;
