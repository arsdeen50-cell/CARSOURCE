const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data as T;
}

export const registerUser = (payload: {
  fullName: string;
  email: string;
  password: string;
}) =>
  request<{ user: any }>(`${API_BASE}/api/auth/register`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginUser = (payload: {
  email: string;
  password: string;
}) =>
  request<{ user: any }>(`${API_BASE}/api/auth/login`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
