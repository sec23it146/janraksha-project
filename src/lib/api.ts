// API base URL — change this in .env for production
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic fetch wrapper
const request = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('janraksha_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
};

// ─── Auth ───────────────────────────────────────────────────
export const authAPI = {
  login: (email: string, password: string) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  register: (payload: { name: string; email: string; password: string; phone?: string; aadhaar?: string }) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),

  me: () => request('/auth/me'),

  changePassword: (currentPassword: string, newPassword: string) =>
    request('/auth/change-password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) }),

  forgotPasswordCheck: (email: string) =>
    request('/auth/forgot-password/check', { method: 'POST', body: JSON.stringify({ email }) }),

  forgotPasswordReset: (email: string, securityAnswer: string, newPassword: string) =>
    request('/auth/forgot-password/reset', { method: 'POST', body: JSON.stringify({ email, securityAnswer, newPassword }) }),
};

// ─── Grievances ─────────────────────────────────────────────
export const grievanceAPI = {
  submit: (payload: {
    title: string;
    description: string;
    category?: string;
    location: { lat: number; lng: number; address: string };
  }) => request('/grievances', { method: 'POST', body: JSON.stringify(payload) }),

  list: (params?: { status?: string; category?: string; priority?: string; page?: number }) => {
    const qs = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
    return request(`/grievances${qs}`);
  },

  get: (id: string) => request(`/grievances/${id}`),

  updateStatus: (id: string, status: string, remark?: string) =>
    request(`/grievances/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, remark }) }),

  assign: (id: string, officerId: string) =>
    request(`/grievances/${id}/assign`, { method: 'PATCH', body: JSON.stringify({ officerId }) }),

  delete: (id: string) => request(`/grievances/${id}`, { method: 'DELETE' }),
};

// ─── Stats ──────────────────────────────────────────────────
export const statsAPI = {
  overview: () => request('/stats/overview'),
  byDepartment: () => request('/stats/by-department'),
  byCategory: () => request('/stats/by-category'),
  weeklyTrends: () => request('/stats/weekly-trends'),
  map: () => request('/stats/map'),
};

// ─── Users ──────────────────────────────────────────────────
export const userAPI = {
  list: (params?: { role?: string; page?: number }) => {
    const qs = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
    return request(`/users${qs}`);
  },
  create: (payload: { name: string; email: string; password: string; role: string; department?: string }) =>
    request('/users', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: string, updates: Record<string, unknown>) =>
    request(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
};
