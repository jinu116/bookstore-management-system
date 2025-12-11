import React, { useEffect, useState } from "react";
import { getSales, cancelSale } from "../api/api.js";
import salesBg from "../book.jpg"; // your background image

export default function ListSales() {
  const PAGE_SIZE = 15;
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const fetchSales = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getSales();
      setSales(res.data || []);
    } catch {
      setError("Failed to fetch sales");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelSale(id);
      fetchSales();
    } catch {
      alert("Failed to cancel sale");
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const filteredSales = sales.filter((s) =>
    s.product.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredSales.length / PAGE_SIZE);

  const goToPrev = () => { if (page > 1) setPage(page - 1); };
  const goToNext = () => { if (page < totalPages) setPage(page + 1); };

  const buttonStyle = {
    backgroundColor: "#2196f3",
    border: "none",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer",
    color: "#fff",
    fontWeight: 500,
    transition: "0.3s",
  };
  const buttonHoverStyle = { backgroundColor: "#1976d2" };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', sans-serif",
        background: `linear-gradient(rgba(227,242,253,0.6), rgba(227,242,253,0.6)), url(${salesBg}) center/cover no-repeat`,
      }}
    >
      <div
        style={{
          background: "#dfebefe6", // pastel blue card
          padding: "20px",
          borderRadius: 12,
          maxWidth: "1000px",
          margin: "0 auto",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            color: "#045a8d",
            marginBottom: "15px",
            textAlign: "center",
          }}
        >
          Sales List
        </h2>

        <input
          type="text"
          placeholder="Search by product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: 8,
            border: "1px solid #ccc",
            marginBottom: 15,
            width: "100%",
            maxWidth: "400px",
            display: "block",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />

        {loading && <p style={{ textAlign: "center" }}>Loading sales...</p>}
        {error && <p style={{ color: "#c0392b", textAlign: "center" }}>{error}</p>}

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "rgba(255, 255, 255)",
            borderRadius: 10,
          }}
        >
          <thead style={{ backgroundColor: "#b3e5fc" }}>
            <tr>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Product</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Quantity</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Price/unit</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Total</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Date</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Cancelled</th>
              <th style={{ padding: "10px", border: "1px solid #ccc" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredSales
              .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
              .map((s) => (
                <tr key={s.id}>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{s.product.name}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{s.quantity}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{s.pricePerUnit}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{s.totalPrice}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{s.createdAt}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>{s.cancelled ? "Yes" : "No"}</td>
                  <td style={{ padding: "10px", border: "1px solid #ccc" }}>
                    {!s.cancelled && (
                      <button
                        style={buttonStyle}
                        onMouseOver={(e) => (e.target.style.backgroundColor = buttonHoverStyle.backgroundColor)}
                        onMouseOut={(e) => (e.target.style.backgroundColor = buttonStyle.backgroundColor)}
                        onClick={() => handleCancel(s.id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* Pagination */}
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
    </div>
  );
}
