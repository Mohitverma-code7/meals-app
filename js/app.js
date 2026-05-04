let state = {
  page: 1,
  totalPages: 1,
  meals: [],
  filtered: []
};

const grid = document.getElementById("mealsGrid");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const pageInfo = document.getElementById("pageInfo");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

/* LOAD DATA */
async function load(page = 1) {
  try {
    loading.style.display = "block";
    grid.innerHTML = ""; // clear while loading

    const res = await getMeals(page);

    const data = res.data;

    state.page = data.page;
    state.totalPages = data.totalPages;
    state.meals = data.data;
    state.filtered = data.data;

    render();
    updatePagination();

  } catch (err) {
    console.error(err);
    grid.innerHTML = `<div class="empty">⚠️ Failed to load meals</div>`;
  } finally {
    loading.style.display = "none";
  }
}

/* RENDER */
function render() {
  grid.innerHTML = "";

  if (!state.filtered.length) {
    grid.innerHTML = `<div class="empty">😢 No meals found</div>`;
    return;
  }

  state.filtered.forEach((meal, index) => {
    const div = document.createElement("div");
    div.className = "meal-card";

    div.innerHTML = `
      <div class="meal-image" style="background-image:url('${meal.strMealThumb}')"></div>
      
      <div class="meal-content">
        <h3>${meal.strMeal}</h3>

        <div class="badges">
          <span class="badge category">${meal.strCategory || "N/A"}</span>
          <span class="badge area">${meal.strArea || "N/A"}</span>
        </div>

        <p>${meal.strInstructions?.substring(0, 80)}...</p>
      </div>
    `;

    div.onclick = () => {
      window.location.href = `recipe.html?id=${meal.idMeal}`;
    };

    // animation delay (nice touch)
    div.style.animationDelay = `${index * 0.05}s`;

    grid.appendChild(div);
  });
}

/* PAGINATION */
function updatePagination() {
  pageInfo.textContent = `Page ${state.page} / ${state.totalPages}`;

  prevBtn.disabled = state.page === 1;
  nextBtn.disabled = state.page === state.totalPages;
}

prevBtn.onclick = () => {
  if (state.page > 1) load(state.page - 1);
};

nextBtn.onclick = () => {
  if (state.page < state.totalPages) load(state.page + 1);
};

/* SEARCH */
searchInput.addEventListener(
  "input",
  debounce((e) => {
    const term = e.target.value.toLowerCase().trim();

    if (!term) {
      state.filtered = state.meals;
    } else {
      state.filtered = state.meals.filter(m =>
        m.strMeal.toLowerCase().includes(term) ||
        m.strCategory?.toLowerCase().includes(term) ||
        m.strArea?.toLowerCase().includes(term)
      );
    }

    render();
  }, 300)
);

/* SIMPLE DEBOUNCE (if not already) */
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

/* INIT */
load(1);