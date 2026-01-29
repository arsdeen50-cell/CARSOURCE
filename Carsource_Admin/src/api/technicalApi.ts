const API_URL = "https://carsource-backend.onrender.com/api/technical";

export const fetchTechnical = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Fetch failed");
  return res.json();
};

export const addTechnical = async (data: FormData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    body: data,
  });

  if (!res.ok) throw new Error("Create failed");
  return res.json();
};

export const updateTechnical = async (id: string, data: FormData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: data,
  });

  if (!res.ok) throw new Error("Update failed");
  return res.json();
};

export const removeTechnical = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Delete failed");
  return res.json();
};
