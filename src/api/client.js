const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.status === 204 ? null : response.json();
}

export const apiClient = {
  baseUrl: API_BASE_URL,
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),

  // Kontrak endpoint selaras dengan bruno/*.bru dan DESIGN.md
  dashboard: {
    getSummary: () => request('/dashboard/summary'),
  },
  tasks: {
    list: () => request('/tasks'),
    create: (payload) => request('/tasks', { method: 'POST', body: JSON.stringify(payload) }),
    updateStatus: (id, status) =>
      request(`/tasks/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    remove: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),
  },
  habits: {
    list: () => request('/habits'),
    check: (id, payload) => request(`/habits/${id}/check`, { method: 'POST', body: JSON.stringify(payload) }),
  },
  projects: {
    list: () => request('/projects'),
    create: (payload) => request('/projects', { method: 'POST', body: JSON.stringify(payload) }),
  },
  goals: {
    list: () => request('/goals'),
    update: (id, payload) => request(`/goals/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  },
  finance: {
    list: () => request('/finance'),
    create: (payload) => request('/finance', { method: 'POST', body: JSON.stringify(payload) }),
  },
  vault: {
    list: () => request('/vault'),
  },
  ai: {
    chat: (payload) => request('/ai/agent', { method: 'POST', body: JSON.stringify(payload) }),
  },
};
