function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* 🔥 short description (3–4 lines max) */
function getShortDescription(text, maxSentences = 2) {
  if (!text) return "";

  const clean = text.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
  const sentences = clean.split(". ").filter(Boolean);
  const short = sentences.slice(0, maxSentences).join(". ");

  return short + (short.endsWith(".") ? "" : "...");
}

/* ingredients */
function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ing && ing.trim()) {
      list.push(`${measure || ""} ${ing}`.trim());
    }
  }
  return list;
}