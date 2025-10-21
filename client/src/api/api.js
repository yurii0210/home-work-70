import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const getToken = () => localStorage.getItem('token');

const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // якщо потрібні куки для сесій
});

// Додаємо interceptor для авторизації
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Можна додати інтерцептор для відповіді, щоб ловити глобально 401/403
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Можна обробляти глобально помилки авторизації
    // if (error.response?.status === 401) { ... }
    return Promise.reject(error);
  }
);

export default axiosInstance;
