import dbConnect from "@/lib/mongodb";
import Product from "@/models/product";

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === "GET") {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.status(200).json(product);
  }

  if (req.method === "PUT") {
    const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.status(200).json(product);
  }

  if (req.method === "DELETE") {
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.status(200).json({ message: "Product deleted" });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
