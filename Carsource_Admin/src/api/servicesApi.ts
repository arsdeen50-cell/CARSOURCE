const API_URL = "https://carsource-backend.onrender.com/api/services";

export const fetchServices = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Fetch services failed");
  return res.json();
};

export const addService = async (data: FormData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    body: data,
  });

  if (!res.ok) throw new Error("Create service failed");
  return res.json();
};

export const updateService = async (id: string, data: FormData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: data,
  });

  if (!res.ok) throw new Error("Update service failed");
  return res.json();
};

export const removeService = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Delete service failed");
  return res.json();
};
