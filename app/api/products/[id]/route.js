import dbConnect from "@/lib/mongodb";
import Product from "@/models/product";

export async function GET(req, { params }) {
  await dbConnect()
  const { id } = await params
  const product = await Product.findById(id)
  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 })
  }
  return Response.json(product)
}

export async function PUT(req, { params }) {
  await dbConnect()
  const { id } = await params
  const body = await req.json()
  const product = await Product.findByIdAndUpdate(id, body, { new: true })
  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 })
  }
  return Response.json(product)
}

export async function DELETE(req, { params }) {
  await dbConnect()
  const { id } = await params
  const product = await Product.findByIdAndDelete(id)
  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 })
  }
  return Response.json({ message: "Product deleted" })
}
