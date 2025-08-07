const items = [
  "apple",
  "banana",
  "orange",
  "grape",
  "mango",
  "lemon",
  "peach",
  "plum",
  "cherry",
  "kiwi",
  "lord",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "1",
];

const input = document.getElementById("searchInput");
const fruitList = document.getElementById("fruitList");

function filterFruits() {
  let bichsen = input.value.toLowerCase();
  fruitList.innerHTML = "";
  let shuugeed = [];
  for (let i = 0; i < items.length; i++) {
    let jims = items[i];
    if (jims.includes(bichsen)) {
      shuugeed.push(jims);
    }
  }
  for (let i = 0; i < shuugeed.length; i++) {
    let li = document.createElement("li");
    li.textContent = shuugeed[i];
    fruitList.appendChild(li);
  }
}

input.addEventListener("input", filterFruits);
