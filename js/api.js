const API = "https://api.freeapi.app/api/v1/public/meals";

async function getMeals(page = 1) {
  const res = await fetch(`${API}?page=${page}`);
  return res.json();
}

async function getMealById(id) {
  const res = await fetch(`${API}/${id}`);
  return res.json();
}