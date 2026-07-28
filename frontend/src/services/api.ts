import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("springreact_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Redirect to login if the token is invalid/expired
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("springreact_token");
      localStorage.removeItem("springreact_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
