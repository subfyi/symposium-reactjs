export function normalizeEndpoint(value = 'http://127.0.0.1:5088/api') {
    const endpoint = value.trim().replace(/\/+$/, '');
    return /\/api$/i.test(endpoint) ? endpoint : `${endpoint}/api`;
}

export const apiEndpoint = normalizeEndpoint(import.meta.env?.VITE_ENDPOINT);

export function resolveFileUrl(path, base = apiEndpoint) {
    if (!path) return null;
    if (/^https?:\/\//i.test(path)) return path;
    return normalizeEndpoint(base) + '/' + path.replace(/^\/+/, '').replace(/^api\//i, '');
}
