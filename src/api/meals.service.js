import api from "./axios";

export const searchMeals = async (query) => {
  const { data } = await api.get("search.php", {
    params: { s: query },
  });
  return data.meals || [];
};

export const getMealById = async (id) => {
  const { data } = await api.get("lookup.php", {
    params: { i: id },
  });
  return data.meals?.[0] || null;
};

export const getDefaultMeals = async () => {
  const { data } = await api.get("filter.php", {
    params: { c: "Seafood" },
  });
  return data.meals || [];
};

export const getCategories = async () => {
  const { data } = await api.get("list.php", {
    params: { c: "list" },
  });
  return data.meals || [];
};

export const getMealsByCategory = async (category) => {
  const { data } = await api.get("filter.php", {
    params: { c: category },
  });
  return data.meals || [];
};
