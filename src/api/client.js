import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

let accessToken = null;
let refreshToken = null;

export const Tokens = {
  set: (t, r) => {
    accessToken = t || null;
    refreshToken = r || null;
    localStorage.setItem("accessToken", accessToken ?? "");
    localStorage.setItem("refreshToken", refreshToken ?? "");
  },
  loadFromStorage: () => {
    accessToken = localStorage.getItem("accessToken") || null;
    refreshToken = localStorage.getItem("refreshToken") || null;
  },
  clear: () => {
    accessToken = null;
    refreshToken = null;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  },
  get access() {
    return accessToken;
  },
  get refresh() {
    return refreshToken;
  },
};

Tokens.loadFromStorage();

api.interceptors.request.use((config) => {
  if (Tokens.access) config.headers.Authorization = `Bearer ${Tokens.access}`;
  return config;
});

export default api;
