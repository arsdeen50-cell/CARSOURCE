import axios from "axios";

const BASE =
  import.meta.env.VITE_API_BASE_URL || "https://api.carsource.in";

export const submitContact = async (data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) => {
  const res = await axios.post(`${BASE}/api/contact`, data);
  return res.data;
};
