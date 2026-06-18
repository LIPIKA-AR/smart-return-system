import axios from "axios";

const API_BASE = "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export const submitReturn = (data) => api.post("/returns", data);
export const getReturns = (search = "") =>
  api.get("/returns", { params: search ? { search } : {} });
export const getReturnById = (id) => api.get(`/returns/${id}`);

export default api;
