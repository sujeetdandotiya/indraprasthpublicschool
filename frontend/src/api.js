import axios from "axios";
import { SCHOOL_CONFIG } from "./config";

const TOKEN_STORAGE_KEY = "ips_auth_token";

const api = axios.create({
  baseURL: `${SCHOOL_CONFIG.API_BASE_URL}/api`,
  withCredentials: true,
});

// Har request ke saath saved Bearer token bhejein (cookie fallback)
api.interceptors.request.use((config) => {
  const reqUrl = config.url || "";
  if (reqUrl.includes("/auth/logout")) {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } else {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    const reqUrl = response.config?.url || "";
    if (reqUrl.includes("/auth/login") && response.data?.token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, response.data.token);
    }
    if (reqUrl.includes("/auth/logout")) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    return response;
  },
  (error) => {
    const reqUrl = error.config?.url || "";
    const isAuthAttempt =
      reqUrl.includes("/auth/login") ||
      reqUrl.includes("/auth/logout") ||
      reqUrl.includes("/auth/me");

    if (error.response && error.response.status === 401 && !isAuthAttempt) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.dispatchEvent(
        new CustomEvent("school:session-expired", {
          detail:
            error.response?.data?.message ||
            "Session expired. Please login again.",
        }),
      );
    }
    return Promise.reject(error);
  },
);

export const getImageUrl = (
  path,
  fallback = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
) => {
  if (!path) return fallback;
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:")
  ) {
    return path;
  }
  return `${SCHOOL_CONFIG.API_BASE_URL}${path}`;
};

export default api;
