const TOKEN_KEY = 'madebyrakib-admin-token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY);

export async function api(path, options = {}) {
  const token = getToken();
  const isForm = options.body instanceof FormData;
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: {
      ...(isForm ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    body: options.body && !isForm && typeof options.body !== 'string'
      ? JSON.stringify(options.body)
      : options.body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

export async function checkApi() {
  try { return await api('/health'); } catch { return null; }
}
// --- About, Skills & Experience API Helpers ---
export const getAbout = () => api('/about');
export const updateAbout = (data) => api('/about', { method: 'PUT', body: data });

export const getSkills = () => api('/skills');
export const createSkill = (data) => api('/skills', { method: 'POST', body: data });
export const updateSkill = (id, data) => api(`/skills/${id}`, { method: 'PUT', body: data });
export const deleteSkill = (id) => api(`/skills/${id}`, { method: 'DELETE' });

export const getExperience = () => api('/experience');
export const createExperience = (data) => api('/experience', { method: 'POST', body: data });
export const updateExperience = (id, data) => api(`/experience/${id}`, { method: 'PUT', body: data });
export const deleteExperience = (id) => api(`/experience/${id}`, { method: 'DELETE' });