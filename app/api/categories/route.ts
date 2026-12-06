import { auth } from "@/lib/auth/auth";
import connectDB from "@/lib/db/conectdb";
import Category from "@/model/category";
import { headers } from "next/headers";

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  const category = await request.json();
  const slugCategory = category.name_category
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  if (
    !category ||
    typeof category.name_category !== "string" ||
    !category.name_category.trim()
  ) {
    return Response.json({ error: "Invalid category data." }, { status: 400 });
  }
  await connectDB();
  try {
    const Categories = await Category.create({
      ...category,
      slug: slugCategory,
    });
    return Response.json(Categories, { status: 201 });
  } catch (error: any) {
    if (error?.code === 11000) {
      return Response.json({ error: "Duplicate Category" }, { status: 409 });
    }
    if (error?.name === "ValidationError" || error?.name === "CastError") {
      return Response.json({ error: error.message }, { status: 400 });
    }
    throw error;
  }
}
export async function GET() {
  await connectDB();
  const categories = await Category.find();
  return Response.json(categories);
}
