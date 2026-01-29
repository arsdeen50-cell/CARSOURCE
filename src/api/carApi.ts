const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";
const BASE = `${API_BASE}/api/cars`;

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);

  if (!res.ok) {
    let msg = `Request failed: ${res.status}`;
    try {
      const data = await res.json();
      msg = data?.message || msg;
    } catch {}
    throw new Error(msg);
  }

  return res.json() as Promise<T>;
}

export const fetchCars = async () => request<any[]>(BASE);

export const fetchCarById = async (id: string) => request<any>(`${BASE}/${id}`);

export const addCar = async (formData: FormData) =>
  request(`${BASE}`, { method: "POST", body: formData });

export const updateCar = async (id: string, formData: FormData) =>
  request(`${BASE}/${id}`, { method: "PUT", body: formData });

export const removeCar = async (id: string) =>
  request(`${BASE}/${id}`, { method: "DELETE" });
