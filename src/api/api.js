import axiosClient from "./axiosClient";

// ---- AUTH ----
export const loginUser = (username, password) =>
  axiosClient.post(
    `/auth/login?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
  );
// Signup using query parameters
export const signupUser = (username, password) =>
  axiosClient.post(
    `/auth/signup?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
  );


// ---- PRODUCTS ----
export const getProducts = (page = 0, size = 15) => axiosClient.get(`/products?page=${page}&size=${size}`);
export const createProduct = (data) => axiosClient.post("/products", data);
export const updateProduct = (id, data) => axiosClient.put(`/products/${id}`, data);
export const deleteProduct = (id) => axiosClient.delete(`/products/${id}`);

// ---- SALES ----
export const createSale = (saleData) => axiosClient.post("/sales", saleData);
export const getSales = (page = 0, size = 15) => axiosClient.get(`/sales?page=${page}&size=${size}`);
export const cancelSale = (saleId) => axiosClient.post(`/sales/${saleId}/cancel`);

export default {
  loginUser,
  signupUser,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  createSale,
  getSales,
  cancelSale,
};
