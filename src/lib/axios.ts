import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_MOKE_API,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (optional)
axiosInstance.interceptors.request.use(
  (config) => {
    // You can add token here later
    // config.headers.Authorization = "Bearer token";
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (important)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;