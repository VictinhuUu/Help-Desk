import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("tf_access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  async (err) => {
    if (err.response?.status === 401 && !err.config?._retry) {
      const refresh = localStorage.getItem("tf_refresh");
      if (refresh) {
        try {
          err.config._retry = true;
          const { data } = await axios.post(
            (import.meta.env.VITE_API_URL || "http://localhost:8080/api") + "/auth/refresh",
            { refreshToken: refresh }
          );
          localStorage.setItem("tf_access", data.accessToken);
          localStorage.setItem("tf_refresh", data.refreshToken);
          err.config.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(err.config);
        } catch { /* fall through */ }
      }
      localStorage.removeItem("tf_access");
      localStorage.removeItem("tf_refresh");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
