import React, { useEffect, useState } from "react";
import { getProducts, createSale } from "../api/api.js";
import bgImage from "../book.jpg"; // Add a background image

export default function CreateSale() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [pricePerUnit, setPricePerUnit] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data || []);
    } catch {
      setError("Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const product = products.find((p) => p.id === parseInt(selectedProduct));
    if (product) {
      setPricePerUnit(product.price);
      setTotalPrice(product.price * quantity);
    } else {
      setPricePerUnit(0);
      setTotalPrice(0);
    }
  }, [selectedProduct, quantity, products]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const product = products.find((p) => p.id === parseInt(selectedProduct));
    if (!product) {
      setError("Please select a product");
      return;
    }
    if (quantity > product.quantity) {
      setError("Quantity exceeds available stock");
      return;
    }

    try {
      await createSale({
        productId: product.id,
        quantity,
        pricePerUnit,
        totalPrice,
        createdAt: new Date().toISOString().split("T")[0], // today
      });
      setSuccess("Sale created successfully!");
      setError("");
      setSelectedProduct("");
      setQuantity(1);
      setPricePerUnit(0);
      setTotalPrice(0);
    } catch {
      setError("Failed to create sale");
      setSuccess("");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        background: `url(${bgImage}) center/cover no-repeat`,
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "rgba(173,216,230,0.9)",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ textAlign: "center", fontSize: "2rem", color: "#045a8d", marginBottom: "20px" }}>
          Create Sale
        </h1>

        {error && <p style={{ color: "#c0392b", textAlign: "center" }}>{error}</p>}
        {success && <p style={{ color: "#27ae60", textAlign: "center" }}>{success}</p>}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
            }}
            required
          >
            <option value="">Select Product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} (Stock: {p.quantity})
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
            placeholder="Quantity"
            required
          />

          <input
            type="number"
            value={pricePerUnit}
            disabled
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#e0f7fa",
              color: "#045a8d",
            }}
            placeholder="Price per Unit"
          />

          <input
            type="number"
            value={totalPrice}
            disabled
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#e0f7fa",
              color: "#045a8d",
            }}
            placeholder="Total Price"
          />

          <button
            type="submit"
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#2196f3",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#1976d2")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#2196f3")}
          >
            Submit Sale
          </button>
        </form>

        {selectedProduct && (
          <div style={{ marginTop: "25px" }}>
            <h2 style={{ color: "#045a8d", marginBottom: "10px" }}>Sale Summary</h2>
            <table style={{ width: "100%", borderCollapse: "collapse", background: "#e0f7fa", borderRadius: "8px" }}>
              <thead>
                <tr style={{ background: "#b3e5fc" }}>
                  <th style={{ padding: "10px", border: "1px solid #ccc" }}>Product</th>
                  <th style={{ padding: "10px", border: "1px solid #ccc" }}>Quantity</th>
                  <th style={{ padding: "10px", border: "1px solid #ccc" }}>Price/Unit</th>
                  <th style={{ padding: "10px", border: "1px solid #ccc" }}>Total Price (AED)</th>
                  <th style={{ padding: "10px", border: "1px solid #ccc" }}>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                    {products.find((p) => p.id === parseInt(selectedProduct))?.name}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{quantity}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{pricePerUnit}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{totalPrice}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                    {new Date().toLocaleDateString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
