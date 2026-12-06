"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import { UploadButton } from "@/lib/upImage/uploadthing";
import { ImagePlus, PackagePlus, Sparkles } from "lucide-react";

type CategoryRow = { _id: string; name_category: string };

export default function NewProductPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        image,
        price: Number(price),
        description,
        category,
        slug: name.trim().toLowerCase().replaceAll(" ", "-"),
      }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      setMessage(data?.error ?? "Could not create the product");
      return;
    }

    setMessage("Product created successfully");
    setName("");
    setImage("");
    setPrice("");
    setDescription("");
  }

  const selectedCategory = categories.find((c) => c._id === category);

  return (
    <div className="mx-auto max-w-6xl">
      <div>
        <p className="font-accent text-sm tracking-[0.3em] text-coffee-600 dark:text-gold">
          CATALOGUE
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          New product
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Add a new drink or pastry to the menu. Upload a photo, set the price
          and choose a category.
        </p>
      </div>

      <div className="mt-8 grid w-full min-w-0 grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          onSubmit={handleSubmit}
          className="min-w-0 w-full flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="product-name" className="text-sm font-semibold">
                Product name
              </label>
              <input
                id="product-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ethiopia Guji"
                required
                className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="product-price" className="text-sm font-semibold">
                Price (USD)
              </label>
              <input
                id="product-price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="6"
                type="number"
                min="0"
                required
                className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold">Product image</span>
            <div className="rounded-2xl border border-dashed border-input bg-background p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-secondary text-coffee-600 dark:text-gold">
                  <ImagePlus size={18} />
                </span>
                <div className="text-sm">
                  <p className="font-semibold">Upload a square photo</p>
                  <p className="text-xs text-muted-foreground">
                    JPG or PNG, at least 800px
                  </p>
                </div>
              </div>
              <div className="w-full p-2 min-w-0 sm:w-auto">
                <UploadButton
                  endpoint="productImage"
                  onClientUploadComplete={(res) => {
                    setImage(res[0].ufsUrl);
                  }}
                  onUploadError={(error: Error) => {
                    setMessage(error.message);
                  }}
                />
              </div>
              {image && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-foreground">
                  <Sparkles size={12} className="text-gold" />
                  Image uploaded
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="product-description"
              className="text-sm font-semibold"
            >
              Description
            </label>
            <textarea
              id="product-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jasmine, peach and honey with a clean finish."
              rows={4}
              className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/25"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="product-category" className="text-sm font-semibold">
              Category
            </label>
            <select
              id="product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/25"
            >
              <option value="">Choose a category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name_category}
                </option>
              ))}
            </select>
          </div>

          {message && (
            <p
              role="status"
              className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm font-medium"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950"
          >
            <PackagePlus size={17} />
            Create product
          </button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-5">
            <p className="font-accent text-[11px] tracking-[0.25em] text-muted-foreground">
              LIVE PREVIEW
            </p>

            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              {image ? (
                <img
                  src={image}
                  alt={name || "Product preview"}
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div className="grid aspect-[4/5] place-items-center bg-secondary text-muted-foreground">
                  <ImagePlus size={32} />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display text-lg font-bold">
                    {name || "Product name"}
                  </p>
                  <span className="font-accent text-xl text-foreground">
                    ${price ? Number(price).toLocaleString("en-US") : "0"}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {description ||
                    "A short, tempting description will appear here."}
                </p>
                <p className="mt-3 inline-flex rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                  {selectedCategory?.name_category ?? "Category"}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Tip: keep descriptions to one or two sentences — the best menu
              copy is the kind you can almost taste.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
