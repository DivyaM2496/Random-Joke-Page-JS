let jokeText = document.getElementById("jokeText");
let jokeBtn = document.getElementById("jokeBtn");
let spinnerEl = document.getElementById("spinner");

function joke() {
    let options = {
        method: "GET"
    }
    spinnerEl.classList.toggle("d-none");
    fetch("https://apis.ccbp.in/jokes/random", options)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            spinnerEl.classList.toggle("d-none");
            jokeText.textContent = data.value;
        })

}
jokeBtn.addEventListener("click", joke);
