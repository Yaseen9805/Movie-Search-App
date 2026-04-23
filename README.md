# 🎬 Movie Finder

A lightweight movie search app built with **HTML, CSS, and JavaScript**. It allows users to search for movies, view results, and access detailed information in a modal.

---

## 🚀 Features

* Search movies by title
* Display posters, titles, and release years
* View detailed movie information
* Store results using `localStorage`

---

## 🛠 Tech Stack

* HTML5
* CSS3
* JavaScript (Fetch API, Local Storage)

---

## 🔌 API Setup

This app uses the OMDb API.

Replace the fetch URLs in `script.js`:

```js
fetch(`https://www.omdbapi.com/?s=${query}&apikey=YOUR_API_KEY`)
```

```js
fetch(`https://www.omdbapi.com/?i=${id}&apikey=YOUR_API_KEY`)
```

Get your API key from: [https://www.omdbapi.com/](https://www.omdbapi.com/)

---

## ▶️ Run Locally

```bash
git clone https://github.com/your-username/movie-finder.git
cd movie-finder
```

Open `index.html` in your browser.

---
