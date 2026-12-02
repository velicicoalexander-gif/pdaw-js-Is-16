let sedinte = 0;

const elNumar = document.getElementById("numar");
const btnMinus = document.getElementById("btnMinus");
const btnPlus = document.getElementById("btnPlus");

function actualizeazaNumar() {
  elNumar.textContent = sedinte;
}

btnPlus.addEventListener("click", function () {
  if (sedinte < 6) {
    sedinte++;
    actualizeazaNumar();
  }
});

btnMinus.addEventListener("click", function () {
  if (sedinte > 0) {
    sedinte--;
    actualizeazaNumar();
  }
});

// Bonus: tastele săgeată sus / jos
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowUp" && sedinte < 6) {
    sedinte++;
    actualizeazaNumar();
  } else if (event.key === "ArrowDown" && sedinte > 0) {
    sedinte--;
    actualizeazaNumar();
  }
});