export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, "");
  const url = `${baseUrl}/api${path.startsWith('/') ? path : `/${path}`}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || response.statusText);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}
