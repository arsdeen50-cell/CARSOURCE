import axios from "axios";

/* ---------------- CONFIG ---------------- */

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

const API_URL = `${BASE_URL}/api/technical`;

/* ---------------- REQUESTS ---------------- */

// Get all technical items
export const getTechnicalItems = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Get one by ID
export const getTechnicalById = async (id: string) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

// Create
export const createTechnical = async (formData: FormData) => {
  const res = await axios.post(API_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// Update
export const updateTechnical = async (id: string, formData: FormData) => {
  const res = await axios.put(`${API_URL}/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// Delete
export const deleteTechnical = async (id: string) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
