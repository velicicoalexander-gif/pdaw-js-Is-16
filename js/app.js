let sedinte = 0;
const pretSedinta = 400;

const elNumar = document.getElementById("numar");
const elTotal = document.getElementById("total");
const btnMinus = document.getElementById("btnMinus");
const btnPlus = document.getElementById("btnPlus");
const etichetaReducere = document.getElementById("etichetaReducere");

function actualizeazaPagina() {
  elNumar.textContent = sedinte;

  let total = sedinte * pretSedinta;
  if (sedinte >= 3) {
    total = total * 0.9;
    etichetaReducere.classList.remove("ascuns");
  } else {
    etichetaReducere.classList.add("ascuns");
  }

  elTotal.textContent = total;
}

btnPlus.addEventListener("click", function () {
  if (sedinte < 6) {
    sedinte++;
    actualizeazaPagina();
  }
});

btnMinus.addEventListener("click", function () {
  if (sedinte > 0) {
    sedinte--;
    actualizeazaPagina();
  }
});

// Bonus: tastele săgeată sus / jos
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowUp" && sedinte < 6) {
    sedinte++;
    actualizeazaPagina();
  } else if (event.key === "ArrowDown" && sedinte > 0) {
    sedinte--;
    actualizeazaPagina();
  }
});