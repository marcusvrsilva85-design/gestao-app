import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = 'https://gestao-app-449u.onrender.com';

const api = axios.create({
  baseURL: API_URL,
  // Render Free dorme por inatividade e leva ~1 min para acordar;
  // 10s estourava o timeout na primeira chamada após o sono.
  timeout: 60000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await SecureStore.deleteItemAsync('token');
    }
    return Promise.reject(error);
  }
);

export default api;