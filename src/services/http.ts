const backendOrigin = import.meta.env.VITE_BACKEND_URL
  || (import.meta.env.DEV ? 'http://localhost:8080' : '');

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(new URL(path, backendOrigin), init);
  if (!response.ok) {
    const payload: unknown = await response.json().catch(() => null);
    const message = payload && typeof payload === 'object' && 'error' in payload
      && typeof payload.error === 'string' ? payload.error : null;
    throw new Error(message || 'The service could not complete your request. Please try again.');
  }
  if (response.status === 204) {
    return null as T;
  }
  return response.json() as Promise<T>;
}
