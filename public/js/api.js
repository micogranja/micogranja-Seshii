// ── API Client ──────────────────────────────────────────────
const API = '/api';

function getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('seshi_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
}

async function request(method, path, body) {
    const opts = { method, headers: getHeaders() };
    if (body && method !== 'GET') opts.body = JSON.stringify(body);
    const res = await fetch(`${API}${path}`, opts);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error desconocido');
    return data;
}

export const api = {
    get:  (path) => request('GET', path),
    post: (path, body) => request('POST', path, body),
    put:  (path, body) => request('PUT', path, body),

    // Upload with FormData (profile avatar)
    upload: async (path, formData) => {
        const headers = {};
        const token = localStorage.getItem('seshi_token');
        if (token) headers['Authorization'] = `Bearer ${token}`;
        const res = await fetch(`${API}${path}`, { method: 'PUT', headers, body: formData });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error desconocido');
        return data;
    }
};
