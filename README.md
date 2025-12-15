# 😂 Jokes App

## 📌 Overview

The **Jokes App** is a simple JavaScript web application that fetches and displays random jokes from an API. Users can click a button to get a new joke and see a loading spinner while the joke is being fetched.

This project is excellent for beginners to practice **fetch API**, **DOM manipulation**, and **event handling** in JavaScript.

---

## 🧩 Features

* Fetches a random joke from an API
* Displays joke dynamically on the webpage
* Shows a loading spinner while fetching data
* Updates joke on every button click

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (Fetch API)

---

## ⚙️ How It Works

1. User clicks the **Get Joke** button.
2. `joke()` function is triggered:

   * Toggles spinner visibility
   * Uses `fetch()` to get a joke from `https://apis.ccbp.in/jokes/random`
   * Parses the response to JSON
   * Updates `jokeText` with the fetched joke
   * Hides the spinner after data is received

---

## 📂 Project Structure

```
jokes-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🧪 JavaScript Logic

```js
function joke() {
    let options = { method: "GET" };
    spinnerEl.classList.toggle("d-none");
    fetch("https://apis.ccbp.in/jokes/random", options)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            spinnerEl.classList.toggle("d-none");
            jokeText.textContent = data.value;
        });
}
jokeBtn.addEventListener("click", joke);
```

---

## 📚 Concepts Covered

* Fetch API for making HTTP requests
* Handling JSON data
* DOM element selection and update
* Event handling (`click` event)
* Using CSS classes to show/hide elements dynamically

---

## 🚀 Future Improvements

* Add a button to save favorite jokes
* Display joke categories if API supports them
* Style jokes dynamically with animations
* Handle network errors gracefully
* Load multiple jokes at once

---

## 👩‍💻 Author

Created as a practice project to strengthen **JavaScript Fetch API**, **DOM manipulation**, and **event handling skills**.

---

⭐ If you find this project useful, feel free to star the repository!
