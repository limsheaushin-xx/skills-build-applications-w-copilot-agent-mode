const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(payload?.message || 'Request failed');
  }

  return payload;
}

export const api = {
  // Users
  getUsers: () => request('/users'),
  getUserById: (id) => request(`/users/${id}`),
  createUser: (data) => request('/users', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id, data) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),

  // Teams
  getTeams: () => request('/teams'),
  getTeamById: (id) => request(`/teams/${id}`),
  createTeam: (data) => request('/teams', { method: 'POST', body: JSON.stringify(data) }),
  updateTeam: (id, data) => request(`/teams/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Activities
  getActivities: () => request('/activities'),
  logActivity: (data) => request('/activities', { method: 'POST', body: JSON.stringify(data) }),
  getActivitySummary: (userId) => {
    const params = userId ? `?userId=${encodeURIComponent(userId)}` : '';
    return request(`/activities/summary${params}`);
  },

  // Leaderboard
  getLeaderboard: () => request('/leaderboard'),

  // Workouts
  getWorkoutSuggestions: (userId) => request(`/workouts?userId=${encodeURIComponent(userId)}`),
  createWorkoutSuggestion: (data) => request('/workouts', { method: 'POST', body: JSON.stringify(data) }),
};
