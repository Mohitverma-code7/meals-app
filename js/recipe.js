const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const content = document.getElementById("content");

async function loadRecipe() {
  try {
    if (!id) throw new Error("No recipe ID found");

    let meal = null;

    // 🔥 loop through pages until found
    for (let page = 1; page <= 30; page++) {
      const res = await getMeals(page);

      const meals = res?.data?.data || [];

      meal = meals.find(m => m.idMeal === id);

      if (meal) break;
    }

    if (!meal) {
      throw new Error("Meal not found");
    }

    const ingredients = getIngredients(meal);


    content.innerHTML = `
      <div class="hero" style="background-image:url('${meal.strMealThumb}')">
        <div class="hero-content">
          <h2>${meal.strMeal}</h2>
          <p>${meal.strCategory || "N/A"} • ${meal.strArea || "N/A"}</p>
        </div>
      </div>

      <div class="card">
        <h3>🥘 Ingredients</h3>
        <div class="ingredients">
          ${ingredients.map(i => `
            <div class="ingredient">${i}</div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <h3>📖 Instructions</h3>
        <p class="instructions">${meal.strInstructions}</p>
      </div>
    `;

  } catch (err) {
    console.error(err);
    error.innerText = err.message;
  } finally {
    loading.style.display = "none";
  }
}

loadRecipe();