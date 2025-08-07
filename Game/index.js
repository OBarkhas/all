const startgamebutton = document.getElementById("start-button");
const score = document.querySelector("#score");
const timerElement = document.getElementById("timer");
const repeatButton = document.getElementById("repeat-button");
let timeLeft = 31;
let timerInterval = null;
let moleInterval = null;
let previousHoleId = null;
function holestart() {
  const nuhteidiv = document.getElementById("nuh");
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement("div");
    hole.classList.add("hole");
    hole.id = i.toString();

    const mole = document.createElement("div");
    mole.classList.add("mole");
    mole.style.display = "none";

    hole.appendChild(mole);
    nuhteidiv.appendChild(hole);
    mole.addEventListener("click", function () {
      score.innerText = Number(score.innerText) + 1;
      showRandomMole();
    });
  }
}
window.onload = holestart;
function showRandomMole() {
  console.log(previousHoleId, "omnoh nuhnii Id ");
  hidePreviousMole();
  const randomNumber = Math.floor(Math.random() * 9);
  console.log(randomNumber, "random hisentoo");
  const randomHole = document.getElementById(randomNumber);
  const randomMole = randomHole.querySelector(".mole");
  randomMole.style.display = "block";
  previousHoleId = randomNumber;
}
function hidePreviousMole() {
  if (previousHoleId !== null) {
    const previousHole = document.getElementById(previousHoleId);
    const previousMole = previousHole.querySelector(".mole");
    previousMole.style.display = "none";
  }
}

function allertt() {
  alert(`${score.innerText}`);
}

function scoress() {
  timeLeft = timeLeft - 1;
  timerElement.innerText = timeLeft;
  if (timeLeft <= 0) {
    clearInterval(timerInterval);
    clearInterval(moleInterval);
    const lastMolesHole = document.getElementById(previousHoleId);
    lastMolesHole.querySelector(".mole").style.display = "none";
    allertt();
  }
}

function restartGame() {
  for (let i = 0; i < 9; i++) {
    const hole = document.getElementById(i);
    const mole = hole.querySelector(".mole");
    mole.style.display = "none";
  }
  clearInterval(timerInterval);
  clearInterval(moleInterval);
  timeLeft = 30;
  const timerElement = document.getElementById("timer");
  timerElement.innerHTML = `${31} `;
  score.innerHTML = `${0}`;
}

startgamebutton.addEventListener("click", function () {
  restartGame();
  timerInterval = setInterval(scoress, 1000);
  moleInterval = setInterval(showRandomMole, 1000);
});

repeatButton.addEventListener("click", function () {
  restartGame();
});
