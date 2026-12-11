const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clearBtn");

let tasks = [];
let currentFilter = "all";
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem("tasks");
  tasks = stored ? JSON.parse(stored) : [];
}
function renderTasks() {
  taskList.innerHTML = "";

const visibleTasks = tasks.filter(function (task) {
  if (currentFilter === "active") return !task.completed;
  if (currentFilter === "completed") return task.completed;
  return true;
});

visibleTasks.forEach(function (task) {
  const li = document.createElement("li");
  li.dataset.id = task.id;
  if (task.completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = task.text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
});
    const remaining = tasks.filter(function (t) { return !t.completed; }).length;
    counter.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
}
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({ id: Date.now(), text: text, completed: false });
  saveTasks();
  renderTasks();
  taskInput.value = "";
  taskInput.focus();
}
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});
taskList.addEventListener("click", function (event) {
  const li = event.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
  } else {
    const task = tasks.find(function (t) { return t.id === id; });
    task.completed = !task.completed;
  }

  saveTasks();
  renderTasks();
});
clearBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return !t.completed; });
  saveTasks();
  renderTasks();
});
loadTasks();
renderTasks();
