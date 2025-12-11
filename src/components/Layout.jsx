import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, ShoppingCart, Book, BarChart2 } from "lucide-react";
import logo from "../logo.png";

export default function Layout() {
  const navigate = useNavigate();
  const [openSales, setOpenSales] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token"); // must match key used in login
    navigate("/login", { replace: true }); // prevents back navigation
  };


  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logoContainer}>
          <img src={logo} alt="Logo" style={styles.logo} />
          <h2 style={{ color: "#4e342e" }}>ShelfMaster</h2>
        </div>

        <nav style={styles.nav}>

          {/* HOME */}
          <NavLink
            to="/dashboard"
            style={styles.link}
            className={({ isActive }) => (isActive ? "active-link" : "inactive-link")}
          >
            <Home size={18} style={{ marginRight: 8 }} />
            Home
          </NavLink>

          {/* PRODUCTS */}
          <NavLink
            to="/dashboard/products"
            style={styles.link}
            className={({ isActive }) => (isActive ? "active-link" : "inactive-link")}
          >
            <Book size={18} style={{ marginRight: 8 }} />
            Products
          </NavLink>

          {/* SALES MENU */}
          <button
            onClick={() => setOpenSales(!openSales)}
            style={styles.menuButton}
          >
            <ShoppingCart size={18} style={{ marginRight: 8 }} />
            Sales {openSales ? "▲" : "▼"}
          </button>

          {/* Submenu */}
          {openSales && (
            <div style={styles.subMenu}>
              <NavLink
                to="/dashboard/sales/create"
                style={styles.subLink}
                className={({ isActive }) =>
                  isActive ? "active-sublink" : "inactive-sublink"
                }
              >
                ➤ Create Sale
              </NavLink>

              <NavLink
                to="/dashboard/sales/list"
                style={styles.subLink}
                className={({ isActive }) =>
                  isActive ? "active-sublink" : "inactive-sublink"
                }
              >
                ➤ List Sales
              </NavLink>
              <NavLink
                to="/dashboard/sales/per-item"
                style={styles.subLink}
                className={({ isActive }) =>
                  isActive ? "active-sublink" : "inactive-sublink"
                }
              >
                ➤ Sales Per Item
              </NavLink>
            </div>
          )}

          {/* REPORTS */}
          <NavLink
            to="/dashboard/reports"
            style={styles.link}
            className={({ isActive }) =>
              isActive ? "active-link" : "inactive-link"
            }
          >
            <BarChart2 size={18} style={{ marginRight: 8 }} />
            Sales Report
          </NavLink>

          {/* LOGOUT */}
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>

        </nav>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <Outlet />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
  },

  sidebar: {
    width: 230,
    background: "#d7ccc8",
    display: "flex",
    flexDirection: "column",
    padding: 20,
    boxShadow: "3px 0 10px rgba(0,0,0,0.1)",
  },

  logoContainer: {
    textAlign: "center",
    marginBottom: 30,
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginTop: 10,
  },

  link: {
    color: "#4e342e",
    textDecoration: "none",
    padding: 12,
    borderRadius: 6,
    fontWeight: 600,
    background: "#efebe9",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },

  menuButton: {
    background: "#efebe9",
    border: "none",
    padding: 12,
    textAlign: "left",
    borderRadius: 6,
    fontWeight: 600,
    color: "#4e342e",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },

  subMenu: {
    display: "flex",
    flexDirection: "column",
    paddingLeft: 10,
    gap: 8,
  },

  subLink: {
    color: "#6d4c41",
    padding: "8px 12px",
    borderRadius: 4,
    textDecoration: "none",
    fontSize: "14px",
    background: "#f7f2ef",
    cursor: "pointer",
  },

  logoutBtn: {
    marginTop: "auto",
    padding: 12,
    background: "#8d6e63",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
  },

  main: {
    flex: 1,
    background: "#fcefe6",
    padding: 30,
    overflowY: "auto",
  },
};
