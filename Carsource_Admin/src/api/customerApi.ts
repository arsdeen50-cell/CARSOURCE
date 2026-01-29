import axios from "axios";

const BASE_URL = "https://carsource-backend.onrender.com/api/auth";

export const getAllCustomers = async () => {
  const res = await axios.get(`${BASE_URL}/customers`);
  return res.data;
};

export const deleteCustomer = async (id: string) => {
  const res = await axios.delete(`${BASE_URL}/customers/${id}`);
  return res.data;
};
