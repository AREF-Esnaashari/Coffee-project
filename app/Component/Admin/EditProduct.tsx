import { notFound } from 'next/navigation';
import { isValidObjectId } from 'mongoose';
import connectDB from '@/lib/db/conectdb';
import Product from '@/model/product';
import Category from '@/model/category';
import EditProductForm from './Product/EditProductForm';

async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();

  await connectDB();
  const [product, categories] = await Promise.all([
    Product.findById(id).lean(),
    Category.find().lean(),
  ]);
  if (!product) notFound();

  return (
    <EditProductForm
      id={id}
      initial={{
        name: product.name,
        price: String(product.price),
        description: product.description ?? '',
        image: product.image ?? '',
        isAvailable: product.isAvailable,
        category: product.category?.toString() ?? '',
      }}
      categories={categories.map((c) => ({ _id: String(c._id), name: c.name_category }))}
    />
  );
}

export default EditProduct;
