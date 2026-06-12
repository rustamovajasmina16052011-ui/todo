const formEl = document.getElementById("form");
const messageEl = document.getElementById("message");
const tasksEl = document.querySelector(".tasks");

const modalEl = document.querySelector(".modal");
const overlayEl = document.querySelector(".overlay");
const closeModalEl = document.querySelector(".close-modal");

const editFormEl = document.getElementById("edit-form");

let todos = JSON.parse(localStorage.getItem("list")) || [];
let editId = null;

function setTodos() {
  localStorage.setItem("list", JSON.stringify(todos));
}
function showTodos() {
  tasksEl.innerHTML = "";

  todos.forEach((todo, i) => {
    tasksEl.innerHTML += `
      <li class="task ${todo.completed ? "completed-task" : ""}">
        <p
          ondblclick="toggleCompleted(${i})"
          class="${todo.completed ? "completed" : ""}"
        >
          ${todo.title}
        </p>
        <p>${todo.time}</p>
        <div>
          <img
            onclick="deleteItem(${i})"
            width="20"
            src="./img/delete-svgrepo-com.svg"
          />
          <img
            onclick="editItem(${i})"
            width="20"
            src="./img/edit-svgrepo-com.svg"
          />
        </div>
      </li>
    `;
  });
}

function toggleCompleted(id) {
  todos[id].completed = !todos[id].completed;

  setTodos();
  showTodos();
}

function setTodos() {
  localStorage.setItem("list", JSON.stringify(todos));
}

function deleteItem(id) {
  todos = todos.filter((_, i) => i !== id);
  setTodos();
  showTodos();
}

function toggleCompleted(id) {
  todos[id].completed = !todos[id].completed;

  setTodos();
  showTodos();
}

function editItem(id) {
  editId = id;

  editFormEl["edit-input"].value = todos[id].title;

  openModal();
}

function openModal() {
  modalEl.classList.remove("hidden");
  overlayEl.classList.remove("hidden");
}

function closeModal() {
  modalEl.classList.add("hidden");
  overlayEl.classList.add("hidden");
}

overlayEl.addEventListener("click", closeModal);
closeModalEl.addEventListener("click", closeModal);

editFormEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputText = editFormEl["edit-input"].value.trim();

  if (inputText) {
    todos[editId].title = inputText;
    todos[editId].time = new Date().toLocaleString();

    setTodos();
    showTodos();

    editFormEl.reset();
    closeModal();
  } else {
    messageEl.textContent = "Bo'sh joyni to'ldir";

    setTimeout(() => {
      messageEl.textContent = "";
    }, 2000);
  }
});

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputText = formEl["input"].value.trim();

  if (inputText) {
    todos.push({
      title: inputText,
      time: new Date().toLocaleString(),
      completed: false,
    });

    setTodos();
    showTodos();

    formEl.reset();
    messageEl.textContent = "";
  } else {
    messageEl.textContent = "Bo'sh joyni to'ldir";

    setTimeout(() => {
      messageEl.textContent = "";
    }, 2000);
  }
});

showTodos();
