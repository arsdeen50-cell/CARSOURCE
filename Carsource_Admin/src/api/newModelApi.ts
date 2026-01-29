const API_URL = "https://carsource-backend.onrender.com/api/new-models";

export const fetchNewModels = async () => {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
};

export const addNewModel = async (data: FormData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    body: data,
  });

  const json = await res.json();

  if (!res.ok) {
    console.error("SERVER ERROR:", json);
    throw new Error(json.message || "Create failed");
  }

  return json;
};

export const updateNewModel = async (id: string, data: FormData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: data,
  });

  const json = await res.json();

  if (!res.ok) {
    console.error("SERVER ERROR:", json);
    throw new Error(json.message || "Update failed");
  }

  return json;
};

export const removeNewModel = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const json = await res.json();

  if (!res.ok) {
    console.error("SERVER ERROR:", json);
    throw new Error(json.message || "Delete failed");
  }

  return json;
};
