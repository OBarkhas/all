const input = document.getElementById("input");
const button = document.getElementById("button");
const fruitList = document.querySelector(".fruitList");
const fruitCounthaHaha = document.getElementById("fruitCounthaha");
let fruitId = 0;
let fruitCounthaha = (Number = fruitCounthaHaha.innerText);
function addfruit() {
  const newDiv = document.createElement("div");
  fruitId++;
  const currentId = fruitId;
  newDiv.innerHTML = `<span>
  <span>${input.value}</span>
  <span>Count: <span id = "countt" class="fruit-${currentId}">1</span></span>
  <button id = "increase">Increase</button>
  <button class = "Removebtn">Remove</button>
  </span>`;
  fruitList.appendChild(newDiv);
  const count = document.querySelector(".fruitList");
  document.getElementById("fruitCount").textContent =
    fruitList.childElementCount;

  fruitList.appendChild(newDiv);
  const hi = document.querySelector(".fruitlist");
  document.getElementById("fruitCounthaha").textContent =
    fruitList.childElementCount;
  // fruitCounthaHaha.innerText = Number(newDiv);

  const differentElementCount = fruitList.childElementCount;

  let nemuuleh = newDiv.querySelector("#countt");
  let increase = newDiv.querySelector("#increase");
  increase.addEventListener("click", function () {
    let increaseCount = nemuuleh.innerText;
    nemuuleh.innerText = increaseCount + 1;
  });

  input.value = "";
}
button.addEventListener("click", addfruit);
