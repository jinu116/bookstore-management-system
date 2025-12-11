import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import reportBg from "../book.jpg"; // make sure path is correct

export default function SalesReport() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(0);
  const [size] = useState(20);
  const [totalPages, setTotalPages] = useState(1);

  const fetchSales = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8007/sales/report?page=${page}&size=${size}`);
      const data = await response.json();
      setSales(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error("Error fetching sales:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, [page]);

  const handleDownload = () => {
    window.open("http://localhost:8007/sales/sales-report/download", "_blank");
  };

  const excelButtonStyle = {
    cursor: "pointer",
    backgroundColor: "#6a9cd5",
    color: "#fff",
    border: "none",
    fontWeight: 600,
    transition: "all 0.2s",
    padding: "8px 16px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginLeft: "auto",
  };
  const excelButtonHoverColor = "#0c51a0";

  return (
    <div
      style={{
        padding: "32px",
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url(${reportBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "97%",
          marginBottom: "24px",
          backgroundColor: "rgba(223, 235, 239, 0.9)",
          padding: "12px 16px",
          borderRadius: "8px",
        }}
      >
        <h1 style={{ fontSize: "24px", fontWeight: "bold", color: "#1e3a8a" }}>Sales Report</h1>
        <button
          style={excelButtonStyle}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = excelButtonHoverColor)}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = excelButtonStyle.backgroundColor)}
          onClick={handleDownload}
        >
          <Download size={16} /> Download Excel
        </button>
      </div>

      {loading ? (
        <p>Loading sales...</p>
      ) : sales.length === 0 ? (
        <p>No sales found.</p>
      ) : (
        <div style={{ overflowX: "auto", backgroundColor: "rgba(223, 235, 239, 0.9)", padding: "16px", borderRadius: "8px" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "white",
              boxShadow: "0 0 8px rgba(223, 235, 239, 0.9)",
              borderRadius: "8px",
            }}
          >
            <thead style={{ backgroundColor: "#bfdbfe" }}>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price per Unit</th>
                <th>Total Price</th>
                <th>Date</th>
                <th>Cancelled</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.saleId}>
                  <td>{sale.productName}</td>
                  <td>{sale.quantity}</td>
                  <td>{sale.pricePerUnit}</td>
                  <td>{sale.totalPrice}</td>
                  <td>{sale.createdAt}</td>
                  <td
        style={{
          color: sale.cancelled ? "red" : "inherit",
          fontWeight: sale.cancelled ? "bold" : "normal",
        }}
      >
        {sale.cancelled ? "Cancelled" : ""}
      </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div
            style={{
              marginTop: "24px",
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
        </div>
      )}
    </div>
  );
}

// Styles
const paginationBtnStyle = (disabled) => ({
  padding: "6px 12px",
  borderRadius: "4px",
  border: "none",
  backgroundColor: "#93c5fd",
  cursor: disabled ? "not-allowed" : "pointer",
  fontWeight: "bold",
  opacity: disabled ? 0.5 : 1,
});
