import axios from "axios";

const API_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchProducts = async () => {
  const { data } = await api.get("/products");
  return data;
};

export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const createProduct = async (newProduct) => {
  const { data } = await api.post("/products", newProduct);
  return data;
};

export const updateProduct = async ({ id, ...updatedProduct }) => {
  const { data } = await api.put(`/products/${id}`, updatedProduct);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};

export const searchProducts = async (searchTerm) => {
  const { data } = await api.get(`/products?name_like=${searchTerm}`);
  return data;
};
