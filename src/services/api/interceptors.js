/**
 * InterviewAI — Axios Interceptors
 *
 * Attached to axiosClient in services/api/index.js
 *
 * Request Interceptor:
 *   - Attaches JWT access token to every request header
 *   - Token is read from memory (AuthContext) not localStorage
 *     (Phase 3: pass getToken function from AuthContext)
 *
 * Response Interceptor:
 *   - On 401: attempts silent token refresh via POST /auth/refresh
 *   - On refresh success: retries original request
 *   - On refresh failure: clears auth state, redirects to /login
 *   - All other errors: normalizes error shape for services
 *
 * Phase 2: Interceptors are defined but not active (no real API).
 * Phase 3: Call setupInterceptors(getToken, onLogout) from App.jsx
 *          after AuthContext is initialized.
 */

import axiosClient from './axios.js';
import { ENDPOINTS } from '../../constants/apiEndpoints.js';
import { ROUTES }    from '../../constants/routes.js';

let _getToken  = () => null;
let _onLogout  = () => {};
let _isRefreshing = false;
let _failedQueue  = [];

const processQueue = (error, token = null) => {
  _failedQueue.forEach((prom) => {
    error ? prom.reject(error) : prom.resolve(token);
  });
  _failedQueue = [];
};

/**
 * Call this once from App.jsx after AuthContext is ready.
 * @param {Function} getToken  - Returns current access token string
 * @param {Function} onLogout  - Clears auth state and redirects to /login
 */
export const setupInterceptors = (getToken, onLogout) => {
  _getToken = getToken;
  _onLogout = onLogout;
};

// ── Request Interceptor ────────────────────────────────────
axiosClient.interceptors.request.use(
  (config) => {
    const token = _getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Response Interceptor ───────────────────────────────────
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 — attempt refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (_isRefreshing) {
        return new Promise((resolve, reject) => {
          _failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return axiosClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      _isRefreshing = true;

      try {
        const { data } = await axiosClient.post(ENDPOINTS.AUTH.REFRESH);
        const newToken = data.accessToken;
        _getToken = () => newToken;
        processQueue(null, newToken);
        originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
        return axiosClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        _onLogout();
        window.location.href = ROUTES.LOGIN;
        return Promise.reject(refreshError);
      } finally {
        _isRefreshing = false;
      }
    }

    // Normalize error shape — every service receives { message, status, data }
    const normalizedError = {
      message: error.response?.data?.message || error.message || 'Something went wrong',
      status:  error.response?.status || 0,
      data:    error.response?.data   || null,
    };

    return Promise.reject(normalizedError);
  },
);

export default axiosClient;
