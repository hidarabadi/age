const input = document.getElementById("input")
const button = document.getElementById("button")
const span = document.getElementById("span")

function calk() {
    span.innerHTML = new Date().getFullYear() - new
        Date(button.value).getFullYear;
}

button.addEventListener("click", calk)
