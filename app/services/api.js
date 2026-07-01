const baseUrl = "/api";

export async function apiFetch(path, method = "GET", body, token) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message = errorBody?.error || errorBody?.message || response.statusText;
    throw new Error(message);
  }

  return response.json();
}
