import { auth } from '@/lib/auth/auth';
import connectDB from '@/lib/db/conectdb';
import { makeSlug } from '@/lib/slug';
import Product from '@/model/product';
import { error } from 'console';
import { request } from 'http';
import mongoose, { isValidObjectId } from 'mongoose';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

export async function DELETE(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const sesstion = await auth.api.getSession({ headers: await headers() });
  if (!sesstion) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (sesstion.user.role !== 'admin') {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  const { slug } = await params;
  if (!isValidObjectId(slug)) {
    return Response.json({ error: 'invalid Id' }, { status: 400 });
  }
  await connectDB();
  const deleted = await Product.findByIdAndDelete(slug);

  if (!deleted) return Response.json({ error: 'Not Found' }, { status: 404 });

  return Response.json(deleted);
}
export async function PATCH(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const sesstion = await auth.api.getSession({ headers: await headers() });
  if (!sesstion) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (sesstion.user.role !== 'admin') {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  const { slug } = await params;
  if (!isValidObjectId(slug)) {
    return Response.json({ error: 'Invalid id' }, { status: 400 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Invalid body' }, { status: 400 });
  }
  const allowed = ['name', 'image', 'price', 'description', 'isAvailable', 'category'];
  const updatedProduct: Record<string, unknown> = {};

  for (const key of allowed) {
    if (key in body) updatedProduct[key] = body[key];
  }
  if (Object.keys(updatedProduct).length === 0) {
    return Response.json({ error: 'No valid fields' }, { status: 400 });
  }
  if (typeof updatedProduct.name === 'string') {
    const slugs = makeSlug(updatedProduct.name);

    if (!slugs) {
      return Response.json({ error: 'Invalid name' }, { status: 400 });
    }
    updatedProduct.slug = slugs;
  }
  await connectDB();
  try {
    const update = await Product.findByIdAndUpdate(slug, updatedProduct, {
      new: true,
      runValidators: true,
    });

    if (!update) {
      return Response.json({ error: 'Not found' }, { status: 404 });
    }

    return Response.json(update);
  } catch (error: any) {
    if (error?.code === 11000) {
      return Response.json({ error: 'Duplicate slug' }, { status: 409 });
    }
    if (error?.name === 'ValidationError' || error?.name === 'CastError') {
      return Response.json({ error: error.message }, { status: 400 });
    }
    throw error;
  }
}

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    await connectDB();

    const { slug } = await params;

    const product = await Product.findOne({
      $or: [{ slug }, ...(mongoose.Types.ObjectId.isValid(slug) ? [{ _id: slug }] : [])],
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error(error);

    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
