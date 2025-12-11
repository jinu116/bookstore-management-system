import React, { useEffect, useState } from "react";
import reportBg from "../book.jpg"; // background image

export default function SalesPerItem() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [page, setPage] = useState(0);
  const [size] = useState(10); // items per page
  const [totalPages, setTotalPages] = useState(1);

  const fetchSales = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8007/sales/per-item");
      const data = await res.json();
      setSales(data);
      setTotalPages(Math.ceil(data.length / size));
    } catch (err) {
      console.error("Error fetching sales per item:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  // Pagination slice
  const paginatedSales = sales.slice(page * size, page * size + size);

  return (
    <div
      style={{
        padding: "32px",
        minHeight: "100vh",
        backgroundColor: "#ebf8ff",
        backgroundImage: `url(${reportBg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Transparent overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(223, 235, 239, 0.9)",
          zIndex: 0,
        }}
      ></div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold", color: "#1e3a8a", marginBottom: "24px" }}>
          Sales Per Item
        </h1>

        {loading ? (
          <p>Loading sales...</p>
        ) : sales.length === 0 ? (
          <p>No sales found.</p>
        ) : (
          <>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  backgroundColor: "#fff",
                  boxShadow: "0 0 8px rgba(0,0,0,0.1)",
                  borderRadius: "8px",
                }}
              >
                <thead style={{ backgroundColor: "#bfdbfe" }}>
                  <tr>
                    <th style={thStyle}>Product Name</th>
                    <th style={thStyle}>Sold Quantity</th>
                    <th style={thStyle}>Amount (AED)</th>
                    <th style={thStyle}>Available Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedSales.map((item) => (
                    <tr key={item.productId}>
                      <td style={tdStyle}>{item.productName}</td>
                      <td style={tdStyle}>{item.totalQuantity}</td>
                      <td style={tdStyle}>{item.totalAmount}</td>
                      <td style={tdStyle}>{item.availableQuantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                disabled={page === 0}
                style={paginationBtnStyle(page === 0)}
              >
                Previous
              </button>
              <span style={{ fontWeight: "bold" }}>
                Page {page + 1} of {totalPages}
              </span>
              <button
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages - 1))}
                disabled={page + 1 === totalPages}
                style={paginationBtnStyle(page + 1 === totalPages)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Styles
const thStyle = { border: "1px solid #ddd", padding: "12px", textAlign: "center" };
const tdStyle = { border: "1px solid #ddd", padding: "8px", textAlign: "center" };

const paginationBtnStyle = (disabled) => ({
  padding: "6px 12px",
  borderRadius: "4px",
  border: "none",
  backgroundColor: "#93c5fd",
  cursor: disabled ? "not-allowed" : "pointer",
  fontWeight: "bold",
  opacity: disabled ? 0.5 : 1,
});
