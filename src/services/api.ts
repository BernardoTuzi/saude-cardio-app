import axios from 'axios';

const api = axios.create({
 
  baseURL: 'http://localhost:8080', 
});

// O Interceptador: Ele para a requisição no ar, pendura o crachá (Token) e deixa ela seguir
api.interceptors.request.use(async (config) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

export default api;