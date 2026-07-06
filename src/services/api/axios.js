/**
 * InterviewAI — Axios Instance
 *
 * The single Axios client used by every service.
 * All HTTP configuration lives here — never create
 * a second Axios instance anywhere in the app.
 *
 * Phase 3: This becomes active when backend is running.
 * Phase 2: Services bypass this and return dummy data.
 *
 * Features (Phase 3):
 *   - Base URL from environment variable
 *   - Default headers (Content-Type, Accept)
 *   - 15s timeout
 *   - Request/response interceptors (see interceptors.js)
 */

import axios from 'axios';
import { APP_CONFIG } from '../../config/app.config.js';

const axiosClient = axios.create({
  baseURL:         APP_CONFIG.API_BASE_URL,
  timeout:         APP_CONFIG.API_TIMEOUT,
  withCredentials: true,   // Required for httpOnly refresh token cookie
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
  },
});

export default axiosClient;
