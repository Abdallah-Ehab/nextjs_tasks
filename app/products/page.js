import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/product";
import ProductManager from "@/components/ProductManager";

export default async function Products() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/api/auth/signin");

  await dbConnect();
  const products = await Product.find().lean();
  const serialized = products.map((p) => ({
    _id: p._id.toString(),
    name: p.name,
    price: p.price,
    description: p.description,
  }));

  return <ProductManager initialProducts={serialized} />;
}
