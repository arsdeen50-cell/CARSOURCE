const API_URL = "https://carsource-backend.onrender.com/api/cars";

// ---------------- FETCH ----------------
export const fetchCars = async () => {
  const res = await fetch(API_URL);

  if (!res.ok) throw new Error("Failed to fetch cars");

  return res.json();
};

// ---------------- ADD ----------------
export const addCar = async (data: FormData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    body: data, // FormData → browser sets headers automatically
  });

  if (!res.ok) throw new Error("Failed to add car");

  return res.json();
};

// ---------------- UPDATE ----------------
export const updateCar = async (id: string, data: FormData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: data,
  });

  if (!res.ok) throw new Error("Failed to update car");

  return res.json();
};

// ---------------- DELETE ----------------
export const removeCar = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete car");

  return res.json();
};
