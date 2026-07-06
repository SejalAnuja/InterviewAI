/**
 * InterviewAI — API Client Entry Point
 *
 * Imports axiosClient and the interceptor setup function.
 * Re-exports both so services only need to import from 'services/api'.
 *
 * Usage in services (Phase 3):
 *   import { axiosClient } from '../api';
 *   return axiosClient.get(ENDPOINTS.ANALYTICS.OVERVIEW);
 */

export { default as axiosClient } from './axios.js';
export { setupInterceptors }      from './interceptors.js';
