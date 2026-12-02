let sedinte = 0;
const pretSedinta = 400;

const elNumar = document.getElementById("numar");
const elTotal = document.getElementById("total");
const btnMinus = document.getElementById("btnMinus");
const btnPlus = document.getElementById("btnPlus");
const btnReset = document.getElementById("btnReset");
const etichetaReducere = document.getElementById("etichetaReducere");
const mesajMax = document.getElementById("mesajMax");

function actualizeazaPagina() {
  // 1. Afișăm numărul de ședințe
  elNumar.textContent = sedinte;

  // 2. Calculăm totalul (cu 10% reducere de la 3 ședințe în sus)
  let total = sedinte * pretSedinta;
  if (sedinte >= 3) {
    total = total * 0.9;
    etichetaReducere.classList.remove("ascuns");
  } else {
    etichetaReducere.classList.add("ascuns");
  }
  elTotal.textContent = total;

  // 3. Verificăm limita minimă (0) pentru butonul minus
  if (sedinte === 0) {
    btnMinus.classList.add("gri");
  } else {
    btnMinus.classList.remove("gri");
  }

  // 4. Verificăm limita maximă (6) pentru butonul plus și mesaj
  if (sedinte === 6) {
    btnPlus.classList.add("gri");
    mesajMax.classList.remove("ascuns");
  } else {
    btnPlus.classList.remove("gri");
    mesajMax.classList.add("ascuns");
  }
}

// Evenimente click pe butoane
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

btnReset.addEventListener("click", function () {
  sedinte = 0;
  actualizeazaPagina();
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