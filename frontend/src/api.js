const API_BASE =
  import.meta.env.VITE_API_BASE ||
  (window.location.hostname === 'localhost'
    ? 'http://localhost:8000/backend'
    : '/backend');

export const ASSET_BASE =
  window.location.hostname === 'localhost' ? 'http://localhost:8000' : '';

const TOKEN_KEY = 'tta_admin_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}/${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

// --- Public API ---
export const fetchEvents = (status = '') =>
  request(status ? `events.php?status=${status}` : 'events.php');

export const fetchGallery = (category = '') =>
  request(
    category && category !== 'All'
      ? `gallery.php?category=${encodeURIComponent(category)}`
      : 'gallery.php'
  );

export const fetchAnnouncements = () => request('announcements.php');

export const submitRsvp = (payload) =>
  request('rsvp.php', { method: 'POST', body: JSON.stringify(payload) });

export const submitMembership = (payload) =>
  request('membership.php', { method: 'POST', body: JSON.stringify(payload) });

export const submitContact = (payload) =>
  request('contact.php', { method: 'POST', body: JSON.stringify(payload) });

// --- Admin Auth ---
export const loginAdmin = async (email, password) => {
  const data = await request('auth.php', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  return data.admin;
};

// --- Admin Events CRUD ---
export const createEvent = (payload) =>
  request('events.php', { method: 'POST', body: JSON.stringify(payload) });

export const updateEvent = (payload) =>
  request('events.php', { method: 'PUT', body: JSON.stringify(payload) });

export const deleteEvent = (id) =>
  request(`events.php?id=${id}`, { method: 'DELETE' });

// --- Admin Photo Upload & Gallery ---
export const uploadPhoto = (file, { title, category, event_id, add_to_gallery } = {}) => {
  const formData = new FormData();
  formData.append('photo', file);
  if (title) formData.append('title', title);
  if (category) formData.append('category', category);
  if (event_id) formData.append('event_id', event_id);
  if (add_to_gallery) formData.append('add_to_gallery', '1');

  return request('upload.php', { method: 'POST', body: formData });
};

export const deletePhoto = (id) =>
  request(`gallery.php?id=${id}`, { method: 'DELETE' });

// --- Admin Announcements & View Lists ---
export const createAnnouncement = (payload) =>
  request('announcements.php', { method: 'POST', body: JSON.stringify(payload) });

export const deleteAnnouncement = (id) =>
  request(`announcements.php?id=${id}`, { method: 'DELETE' });

export const fetchRsvps = () => request('rsvp.php');
export const fetchMembers = () => request('membership.php');