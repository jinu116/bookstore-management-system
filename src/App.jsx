import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Login from "./components/LoginPage.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Products from "./components/Products.jsx";
import CreateSale from "./components/CreateSale.jsx";
import ListSales from "./components/ListSales.jsx";
import SalesReport from "./components/SalesReport.jsx";
import SalesPerItem from "./components/SalesPerItem.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Signup from "./components/Signup.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Default Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Products */}
          <Route path="products" element={<Products />} />

          {/* Sales */}
          <Route path="sales/create" element={<CreateSale />} />
          <Route path="sales/list" element={<ListSales />} />
          <Route path="sales/per-item" element={<SalesPerItem />} />

          {/* Reports */}
          <Route path="reports" element={<SalesReport />} />
        </Route>

        {/* Redirect unknown paths */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
