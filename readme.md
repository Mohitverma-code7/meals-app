Here’s a clean, professional **README.md** for your Meals App (you can directly paste this in your project):

---

# 🍽️ Meals App

A modern, responsive recipe discovery web app built using **HTML, CSS, and JavaScript**, powered by the FreeAPI Meals API.
It supports pagination, search, and detailed recipe views in a clean UI.

---

## 🚀 Features

* 📄 Paginated meal listing (10 meals per page)
* 🔍 Real-time search (by name, category, or area)
* 🍲 Detailed recipe page view
* 🖼️ Beautiful food card UI with images
* ⚡ Fast API integration
* 📱 Fully responsive design
* 🎯 Clean state-based architecture

---

## 🌐 API Used

Meals data is fetched from:

```
https://api.freeapi.app/api/v1/public/meals
```

Each meal includes:

* Name
* Image
* Category
* Area (Cuisine type)
* Ingredients
* Instructions

---

## 📂 Project Structure

```
meals-app/
│
├── index.html        # Main page (meal listing)
├── recipe.html       # Single recipe detail page
├── style.css         # UI styling
├── script.js         # Main logic (pagination, search, API)
└── README.md         # Project documentation
```

---

## ⚙️ How It Works

### 1. Fetch Meals

The app fetches 10 meals per page from the API:

```javascript
fetch(`${API}?page=${page}`)
```

---

### 2. Pagination

* `Next` → loads next 10 meals
* `Prev` → loads previous 10 meals

---

### 3. Search

Search works on current page data:

* Meal name
* Category
* Cuisine (Area)

---

### 4. Recipe Page

Clicking a meal opens:

```
recipe.html?id=MEAL_ID
```

Which loads full recipe details dynamically.

---

## 🎨 UI Highlights

* Glassmorphism-inspired design
* Smooth hover animations
* Responsive grid layout
* Modern badge styling for category & cuisine
* Clean typography using Google Fonts

---

## 🛠️ Technologies Used

* HTML5
* CSS3 (Flexbox + Grid)
* Vanilla JavaScript (ES6+)
* FreeAPI Meals API

---

## 📱 Responsive Design

Works smoothly on:

* 📱 Mobile
* 💻 Laptop
* 🖥️ Desktop

---

## 🔮 Future Improvements

* ❤️ Favorite recipes (localStorage)
* 📌 Infinite scroll instead of pagination
* ⏱️ Cooking timer feature
* 🧠 AI recipe suggestions
* 📤 Share recipe as card image
* 🌙 Dark mode support

---

## 🧑‍💻 How to Run

1. Clone or download this repo
2. Open `index.html` in browser
3. Done 🎉

OR use Live Server in VS Code for best experience

---

## 📸 Preview

> Add your screenshots here:

```
/assets/screenshot1.png
/assets/screenshot2.png
```

---

## 👨‍🍳 Author

Built with ❤️ by **Mohit Kumar**

---

