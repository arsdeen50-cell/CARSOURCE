import axios from "axios";

const BASE =
  import.meta.env.VITE_API_BASE_URL || "https://carsource-backend.onrender.com";

export const getAllContacts = async () => {
  const res = await axios.get(`${BASE}/api/contact`);
  return res.data;
};

export const deleteContact = async (id: string) => {
  const res = await axios.delete(`${BASE}/api/contact/${id}`);
  return res.data;
};
