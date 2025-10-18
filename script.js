// Task 0: First Script
console.log("Student: Aida Kentay | Group: SE-23");
alert("Hello, JavaScript World!");

// Task 1: Variables & Operators
let name = "Aida";
let age = 18;
let isStudent = true;
let sum = 10 + 5;
let message = `Hello, my name is ${name}, I am ${age} years old.`;

console.log(name, age, isStudent);
console.log("Sum:", sum);
console.log(message);

// Task 2: Changing Content
document.getElementById("changeBtn").addEventListener("click", () => {
  document.getElementById("changeText").textContent = "The text has been changed successfully!";
});

// Task 3: Changing Styles
const colorBox = document.getElementById("colorBox");
document.getElementById("colorBtn").addEventListener("click", () => {
  colorBox.style.backgroundColor = "lightgreen";
});
document.getElementById("fontBtn").addEventListener("click", () => {
  colorBox.style.fontSize = "22px";
});

// Task 4: Add & Remove List Items
const itemList = document.getElementById("itemList");
document.getElementById("addItem").addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = `Item ${itemList.children.length + 1}`;
  itemList.appendChild(newItem);
});
document.getElementById("removeItem").addEventListener("click", () => {
  if (itemList.lastElementChild) itemList.removeChild(itemList.lastElementChild);
});

// Task 5: Mouse Events
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "coral";
});
hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.backgroundColor = "lightblue";
});

// Task 6: Keyboard Events
const input = document.getElementById("liveInput");
const output = document.getElementById("outputText");
input.addEventListener("keyup", () => {
  output.textContent = input.value;
});

// Task 7: Calculator
function calculate(op) {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  let result;
  switch (op) {
    case '+': result = n1 + n2; break;
    case '-': result = n1 - n2; break;
    case '*': result = n1 * n2; break;
    case '/': result = n2 !== 0 ? n1 / n2 : "Error"; break;
  }
  document.getElementById("calcResult").textContent = result;
}

// Task 8: To-Do List
const addTaskBtn = document.getElementById("addTask");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
let tasks = [];

addTaskBtn.addEventListener("click", () => {
  const taskText = todoInput.value.trim();
  if (taskText === "") return alert("Please enter a task!");
  const li = document.createElement("li");
  li.textContent = taskText;

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.classList.add("delete");
  delBtn.addEventListener("click", () => {
    todoList.removeChild(li);
  });

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  li.appendChild(delBtn);
  todoList.appendChild(li);
  todoInput.value = "";
});
