let plusButton = document.getElementById("plus");
let acButton = document.getElementById("AC");
let numberDiv = document.getElementsByClassName("number")[0];
let counter = 0;
if (window.localStorage.getItem("number")) {
    counter = + window.localStorage.getItem("number");
}
numberDiv.textContent = counter;
plusButton.addEventListener("click", function () {
    counter += 1;
    numberDiv.textContent = counter;
    window.localStorage.setItem("number", counter);
});
acButton.addEventListener("click", function () {
    counter = 0;
    numberDiv.textContent = counter;
    window.localStorage.removeItem("number");
});