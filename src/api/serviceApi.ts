import axios from "axios";

const BASE =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

export const getAllServices = async () => {
  const res = await axios.get(`${BASE}/api/services`);
  return res.data;
};

export const getServiceById = async (id: string) => {
  const res = await axios.get(
    `${BASE}/api/services/${id}`
  );
  return res.data;
};
