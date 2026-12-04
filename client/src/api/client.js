const BASE_URL = import.meta.env.VITE_API_URL ?? '/api/v1';

export class ApiRequestError extends Error {
  constructor(message, status, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function request(path, { method = 'GET', body, params } = {}) {
  const query = params ? `?${new URLSearchParams(params)}` : '';
  const res = await fetch(`${BASE_URL}${path}${query}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiRequestError(json.error?.message ?? 'Request failed', res.status, json.error?.details);
  }
  return json;
}
