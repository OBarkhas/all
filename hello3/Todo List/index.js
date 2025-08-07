const input = document.getElementById("input");
const addButton = document.getElementById("add-todo-button");
const todoLists = document.getElementById("todo-lists");
const taskyet = document.querySelector(".taskyet");
function addTodo() {
  const inputValue = input.value;
  const todoList = document.createElement("div");
  todoList.innerHTML = `<div style='display:flex'><input type="checkbox" class="check"/> 
  <div class='todo-text'>${inputValue}</div></div> <button class="delete">delete</button>`;
  todoLists.appendChild(todoList);
  todoList.classList.add("todo-element");
  const deletebtn = todoList.querySelector(".delete");
  deletebtn.addEventListener("click", function () {
    todoLists.removeChild(todoList);
  });
  const check = todoList.querySelector(".check");
  const todoText = todoList.querySelector(".todo-text");

  check.style.accentColor = "red";
  check.addEventListener("change", function () {
    check.style.accentColor = check.checked ? "green" : "blue";

    check.checked
      ? (todoText.style.textDecoration = "line-through")
      : (todoText.style.textDecoration = "");
  });

  input.value = "";
}
addButton.addEventListener("click", addTodo);

addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});
