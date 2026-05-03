const API = "https://api.freeapi.app/api/v1/public/meals";

let state = {
  page: 1,
  meals: [],
  filtered: [],
  search: ""
};

const grid = document.getElementById("mealsGrid");
const loading = document.getElementById("loading");
const pageInfo = document.getElementById("pageInfo");
const searchInput = document.getElementById("searchInput");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

/* FETCH */
async function fetchMeals(page = 1) {
  try {
    loading.style.display = "block";

    const res = await fetch(`${API}?page=${page}`);
    const json = await res.json();

    const data = json.data;

    state.page = data.page;
    state.meals = data.data;
    state.filtered = data.data;

    render();
    updatePagination(data.totalPages);

  } catch (err) {
    console.error(err);
  } finally {
    loading.style.display = "none";
  }
}

/* RENDER */
function render() {
  grid.innerHTML = "";

  const meals = state.filtered;

  if (!meals.length) {
    grid.innerHTML = `<div class="empty">No meals found 😢</div>`;
    return;
  }

  meals.forEach((meal, index) => {
    const card = document.createElement("div");
    card.className = "meal-card";
    card.onclick = () => openRecipe(meal.idMeal);
    card.style.cursor = 'pointer';

    // Parse ingredients
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && measure && ing.trim() && measure.trim()) {
        ingredients.push(`${measure.trim()} ${ing.trim()}`);
      }
    }

    const instructionPreview = meal.strInstructions ? meal.strInstructions.substring(0, 120) + '...' : '';

    card.innerHTML = `
      <div class="meal-image" style="background-image: url('${meal.strMealThumb}')">
      </div>
      <div class="meal-content">
        <h3 class="meal-name">${meal.strMeal}</h3>
        <div class="badges">
          <span class="badge category">${meal.strCategory || 'N/A'}</span>
          <span class="badge area">${meal.strArea || 'N/A'}</span>
        </div>
        <div class="ingredients">
          <strong>Key Ingredients:</strong><br>${ingredients.slice(0, 4).map(ing => `• ${ing}`).join('<br>')}
        </div>
        <p class="instruction">${instructionPreview}</p>
      </div>
    `;

    // Stagger animation
    card.style.animationDelay = `${index * 0.1}s`;
    
    grid.appendChild(card);
  });
}

/* PAGINATION */
function updatePagination(totalPages) {
  pageInfo.textContent = `Page ${state.page} / ${totalPages}`;

  prevBtn.disabled = state.page === 1;
  nextBtn.disabled = state.page === totalPages;
}

prevBtn.onclick = () => {
  if (state.page > 1) fetchMeals(state.page - 1);
};

nextBtn.onclick = () => {
  fetchMeals(state.page + 1);
};

/* SEARCH */
searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();

  state.filtered = state.meals.filter(meal =>
    meal.strMeal.toLowerCase().includes(term) ||
    meal.strCategory?.toLowerCase().includes(term) ||
    meal.strArea?.toLowerCase().includes(term)
  );

  render();
});

/* OPEN RECIPE */
function openRecipe(id) {
  window.open(`recipe.html?id=${id}`, '_blank');
}

/* INIT */
fetchMeals(1);
