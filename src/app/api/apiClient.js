import axios from 'axios';
import { baseURL } from '../../../config';

const localBaseURL = 'https://portal.rapidexpress.pk';
const liveBaseURL = 'https://portal-backend.rapidexpress.pk';

const getAuthToken = () => {
  return localStorage.getItem('authToken') || '';
};

// Create axios instance
const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
});

// Add interceptor for Bearer token
apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Export axios helpers for cancellation
export const createCancelToken = () => axios.CancelToken.source();
export const isCancel = axios.isCancel;

export default apiClient;
