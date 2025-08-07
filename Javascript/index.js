function calculate() {
  const number1 = +document.getElementById("number1").value;
  const number2 = +document.getElementById("number2").value;
  const number3 = +document.getElementById("number3").value;
  const operation1 = document.getElementById("operation1").value;
  const operation2 = document.getElementById("operation2").value;
  let result = "";
  let result2 = "";

  if (operation1 === "plus") {
    result = number1 + number2;
  } else if (operation1 === "minus") {
    result = number1 - number2;
  } else if (operation1 === "multiply") {
    result = number1 * number2;
  } else if (operation1 === "division") {
    if (number2 !== 0) {
      result = number1 / number2;
    } else {
      result = "0-d huvaagddgguie";
    }
  } else {
    result = "chadku ooro bod";
  }

  if (operation2 === "plus") {
    result2 = result + number3;
  } else if (operation2 === "minus") {
    result2 = result - number3;
  } else if (operation2 === "multiply") {
    result2 = result * number3;
  } else if (operation2 === "division") {
    if (number3 !== 0) {
      result2 = result / number3;
    } else {
      result2 = "0-d huvaagddgguie";
    }
  } else {
    result2 = "chadku ooro bod";
  }
  document.getElementById("result2").innerText = result2;
}
