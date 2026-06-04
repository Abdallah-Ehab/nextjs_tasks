import { getSession } from "next-auth/react";
import { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const body = { ...form, price: Number(form.price) };
    if (editingId) {
      await fetch(`/api/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
    setForm({ name: "", price: "", description: "" });
    setEditingId(null);
    fetchProducts();
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  }

  function handleEdit(product) {
    setForm({
      name: product.name,
      price: product.price?.toString() || "",
      description: product.description || "",
    });
    setEditingId(product._id);
  }

  function handleCancel() {
    setForm({ name: "", price: "", description: "" });
    setEditingId(null);
  }

  return (
    <div>
      <h2 className="mb-4">Products</h2>

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">{editingId ? "Edit Product" : "Add Product"}</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-5">
                <input
                  className="form-control"
                  placeholder="Product name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <div className="input-group">
                  <span className="input-group-text">$</span>
                  <input
                    className="form-control"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="col-md-4">
                <input
                  className="form-control"
                  placeholder="Description (optional)"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div className="col-12 d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  {editingId ? "Update Product" : "Add Product"}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Product List</h5>
          <span className="badge bg-secondary">{products.length} items</span>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th style={{ width: "120px" }}>Price</th>
                  <th>Description</th>
                  <th style={{ width: "160px" }} className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center text-muted py-4">
                      No products yet. Add one above!
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p._id}>
                      <td className="fw-medium">{p.name}</td>
                      <td className="text-nowrap">${p.price?.toFixed(2)}</td>
                      <td className="text-muted">{p.description || "—"}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-warning me-1"
                          onClick={() => handleEdit(p)}
                          title="Edit"
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(p._id)}
                          title="Delete"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (!session) {
    return {
      redirect: { destination: "/api/auth/signin", permanent: false },
    };
  }
  return { props: {} };
}
