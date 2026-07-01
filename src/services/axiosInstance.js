import axios from "axios";

// Single axios instance used across the whole application.
// No component or thunk should import axios directly — everything
// goes through this instance so base URL, timeouts and headers
// stay consistent in one place.
const axiosInstance = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Central place to normalize error messages coming back from
// JSON Server / network failures so thunks can rely on a
// predictable shape.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong while talking to the server.";
    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;
