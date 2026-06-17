import axios from 'axios';

// Alterado de 'localhost' para o seu IP da rede: 192.168.0.8
const api = axios.create({
  baseURL: 'http://192.168.0.8:8080',
});

// Interceptador: injeta o token automaticamente em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;