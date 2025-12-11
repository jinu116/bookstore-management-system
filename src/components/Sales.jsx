import React from "react";
import { Link } from "react-router-dom";

export default function Sales() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Sales</h2>

      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px"
      }}>
        <Link to="/sales/create" style={styles.card}>
          ➕ Create Sale
        </Link>

        <Link to="/sales/list" style={styles.card}>
          📄 List Sales
        </Link>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: "18px 25px",
    background: "#dfefff",
    borderRadius: "12px",
    textDecoration: "none",
    color: "#003d77",
    fontWeight: "600",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};
