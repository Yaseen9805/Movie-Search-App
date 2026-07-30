# Movie Finder

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)

## Short description

A lightweight movie search app built with plain HTML, CSS, and JavaScript. Search a title, browse the results, and open a modal for more details on any movie, using data from the OMDb API.

## Technologies

HTML5, CSS3, JavaScript (Fetch API, localStorage), OMDb API

## Features

- Search for movies by title
- Results show each movie's poster, title, and release year
- Click a result to view detailed information in a modal
- Search results are stored with localStorage

## The process

This project was about consuming an external movie database API and turning its JSON responses into a usable search experience. The two main calls (searching by title and fetching a single movie's details by ID) needed separate handling, since a search returns a list of matches while a details lookup returns one full record for the modal.

## What I learned

- Making multiple types of requests to the same API (search vs. detail lookup) and handling their different response shapes
- Rendering search results as a list and wiring up click handlers to open a details modal
- Managing an API key as a configuration value kept out of the main logic
- Caching results locally with localStorage to avoid unnecessary repeat requests

## How it can be improved

- Move the API key out of the source file and into an environment variable
- Add pagination for searches with many results
- Add a loading indicator while a search is in progress
- Add graceful handling for movies with missing posters or data

## How to run the project

1. Clone the repo
2. Get a free API key from OMDb and add it to the fetch URLs in `script.js`
3. Open `index.html` directly in your browser
