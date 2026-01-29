// src/api/movingCarApi.ts

const API_URL = "https://carsource-backend.onrender.com/api/new-models";

export const fetchMovingCars = async () => {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
};
