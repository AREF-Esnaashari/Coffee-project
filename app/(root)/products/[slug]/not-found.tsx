import React from 'react';
import Link from 'next/link';

function Notfound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6 bg-[#0b0b0b] text-white">
      <div className="max-w-xl w-full text-center">
        <div className="relative mb-8">
          <h1 className="text-[150px] sm:text-[200px] leading-none font-black tracking-tighter text-[#1d1d1d]">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-yellow-400 text-black px-5 py-2 rounded-full text-sm font-bold rotate-[-8deg]">
              PAGE NOT FOUND
            </span>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Oops! Page Not Found</h2>

        <p className="text-gray-400 leading-7 mb-9 max-w-md mx-auto">
          The page you're looking for doesn't exist or may have been moved. Let's get you back on
          track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/products"
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-7 py-3 rounded-xl transition-all"
          >
            Explore Products
          </Link>

          <Link
            href="/"
            className="border border-white/15 hover:bg-white/10 px-7 py-3 rounded-xl transition-all"
          >
            Back to Home
          </Link>
        </div>

        <p className="text-xs text-gray-600 mt-12 tracking-widest">ERROR 404 — NOTHING HERE</p>
      </div>
    </main>
  );
}

export default Notfound;
