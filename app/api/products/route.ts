import { headers } from 'next/headers';
import { auth } from '@/lib/auth/auth';
import Product from '@/model/product';
import connectDB from '@/lib/db/conectdb';
import { makeSlug } from '@/lib/slug';
import { error } from 'console';

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (session.user.role !== 'admin') {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Invalid body' }, { status: 400 });
  }
  if (typeof body.name !== 'string') {
    return Response.json({ error: 'Invalid name' }, { status: 400 });
  }
  const slug = makeSlug(body.name);

  if (!slug) {
    return Response.json({ error: 'Invalid name' }, { status: 400 });
  }

  await connectDB();

  try {
    const product = await Product.create({ ...body, slug });
    return Response.json(product, { status: 201 });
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
export async function GET() {
  await connectDB();

  const products = await Product.find();

  if (products.length === 0) {
    return Response.json({ error: 'No products found' }, { status: 404 });
  }

  return Response.json(products);
}
