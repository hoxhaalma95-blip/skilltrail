let token = localStorage.getItem('token');

export const getUser = () => {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
};
export const setSession = (t, user) => {
  token = t;
  if (t) { localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(user)); }
  else { localStorage.removeItem('token'); localStorage.removeItem('user'); }
};
export const isLoggedIn = () => !!token;

const call = async (url, opts = {}) => {
  const res = await fetch(url, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (res.status === 401 && token) { setSession(null); window.location.reload(); }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const first = body.errors && Object.values(body.errors)[0]?.[0];
    throw new Error(first || body.message || `Request failed: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
};

export const register = (body) => call('/api/register', { method: 'POST', body: JSON.stringify(body) });
export const login = (body) => call('/api/login', { method: 'POST', body: JSON.stringify(body) });
export const logout = () => call('/api/logout', { method: 'POST' }).catch(() => {});

export const getSkills = () => call('/api/skills');
export const getNext = () => call('/api/skills/next');
export const addSkill = (body) => call('/api/skills', { method: 'POST', body: JSON.stringify(body) });
export const updateSkill = (id, body) => call(`/api/skills/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
export const deleteSkill = (id) => call(`/api/skills/${id}`, { method: 'DELETE' });

export const getActivity = () => call('/api/activity');
export const checkIn = () => call('/api/activity', { method: 'POST' });