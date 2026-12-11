import axios from "axios";
import { SCHOOL_CONFIG } from "./config";

const api = axios.create({
  baseURL: `${SCHOOL_CONFIG.API_BASE_URL}/api`,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const reqUrl = error.config?.url || "";
    const isAuthAttempt =
      reqUrl.includes("/auth/login") ||
      reqUrl.includes("/auth/logout") ||
      reqUrl.includes("/auth/me");

    if (error.response && error.response.status === 401 && !isAuthAttempt) {
      window.dispatchEvent(
        new CustomEvent("school:session-expired", {
          detail:
            error.response?.data?.message ||
            "Session expired (5 min inactivity). Redirected to Home.",
        })
      );
    }
    return Promise.reject(error);
  }
);

export const getImageUrl = (
  path,
  fallback = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
) => {
  if (!path) return fallback;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  return `${SCHOOL_CONFIG.API_BASE_URL}${path}`;
};

export default api;
