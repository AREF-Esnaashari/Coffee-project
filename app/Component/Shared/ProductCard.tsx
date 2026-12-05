/* eslint-disable @next/next/no-img-element */
import type { TProduct } from '@/context/product';
import Link from 'next/link';

export type Product = TProduct;

function ProductCard({ product }: { product: Product }) {
  function handle(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
  }
  return (
    <Link href={`/products/${product.slug}`}>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl hover:shadow-coffee-950/5">
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 font-accent text-[11px] tracking-[0.2em] backdrop-blur ${
              product.isAvailable ? 'bg-gold text-coffee-950' : 'bg-coffee-950/70 text-coffee-200'
            }`}
          >
            {product.isAvailable ? 'AVAILABLE' : 'SOLD OUT'}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="line-clamp-1 font-display text-lg font-bold text-card-foreground">
            {product.name}
          </h3>
          <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-1 flex items-center justify-between gap-3 border-t border-border pt-4">
            <span className="font-accent text-2xl tracking-wide text-foreground">
              ${product.price.toLocaleString('en-US')}
            </span>
            <button
              type="button"
              disabled={!product.isAvailable}
              className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
              onClick={(e) => handle(e)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;
