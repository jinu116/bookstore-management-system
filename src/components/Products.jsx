import React, { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api/api.js";
import bookImage from "../book.jpg";

export default function Products() {
  const PAGE_SIZE = 15;
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ name: "", description: "", price: "", quantity: "" });
  const [editId, setEditId] = useState(null);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateProduct(editId, form);
      } else {
        await createProduct(form);
      }
      setForm({ name: "", description: "", price: "", quantity: "" });
      setEditId(null);
      loadProducts();
    } catch (err) {
      console.error("Error saving product", err);
    }
  };

  const onEdit = (p) => {
    setEditId(p.id);
    setForm({ name: p.name, description: p.description, price: p.price, quantity: p.quantity });
  };

  const onDelete = async (id) => {
    try {
      await deleteProduct(id);
      loadProducts();
    } catch (err) {
      console.error("Error deleting product", err);
    }
  };

  const totalPages = Math.ceil(products.length / PAGE_SIZE);

  const goToPrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const goToNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const buttonStyle = {
    backgroundColor: "#2196f3", // pastel blue
    border: "none",
    padding: "8px 16px",
    borderRadius: 8,
    cursor: "pointer",
    color: "#fff",
    fontWeight: 500,
    transition: "0.3s",
  };

  const buttonHoverStyle = {
    backgroundColor: "#1976d2",
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        background: `url(${bookImage}) center/cover no-repeat`,
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* FORM */}
      <div
        style={{
          marginBottom: "40px",
          background: "rgba(173,216,230,0.9)", // pastel blue
          padding: 20,
          borderRadius: 12,
        }}
      >
        <h2 style={{ color: "#045a8d" }}>{editId ? "Edit Product" : "Add New Product"}</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
            />
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
            />
            <div style={{ display: "flex", gap: 12 }}>
              <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
              />
              <input
                type="number"
                placeholder="Quantity"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                required
                style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
              />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button
              type="submit"
              style={buttonStyle}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              {editId ? "Update Product" : "Add Product"}
            </button>
            <button
              type="button"
              style={buttonStyle}
              onClick={() => {
                setForm({ name: "", description: "", price: "", quantity: "" });
                setEditId(null);
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* TABLE */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "rgba(173,216,230,0.85)", // pastel blue
          padding: 20,
          borderRadius: 12,
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#b3e5fc" }}>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>{p.price}</td>
              <td>{p.quantity}</td>
              <td style={{ display: "flex", gap: 8 }}>
                <button
                  style={buttonStyle}
                  onClick={() => onEdit(p)}
                  onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                  onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
                >
                  Edit
                </button>
                <button
                  style={buttonStyle}
                  onClick={() => onDelete(p.id)}
                  onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                  onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 20 }}>
        <button
          onClick={goToPrev}
          disabled={page === 1}
          style={{ ...buttonStyle, backgroundColor: page === 1 ? "#90caf9" : buttonStyle.backgroundColor }}
        >
          Previous
        </button>
        <span style={{ alignSelf: "center", color: "#045a8d", fontWeight: "bold" }}>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={goToNext}
          disabled={page === totalPages}
          style={{ ...buttonStyle, backgroundColor: page === totalPages ? "#90caf9" : buttonStyle.backgroundColor }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
