const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let tableBody = document.querySelector("tbody");
let nameInput = document.querySelector("#name-input");
let descInput = document.querySelector("#desc-input");

let editIndex = null;
let taskBtn = document.querySelector("#task-btn");

function displayTasks(tasks) {
  tableBody.innerHTML = "";

  tasks.forEach((task, index) => {
    tableBody.innerHTML += `
            <tr>
                <th scope="row">${index + 1}</th>
                <td>${task.taskName}</td>
                <td>${task.taskDesc}</td>
                <td class="text-${task.taskStatus ? "success" : "danger"}">${task.taskStatus ? "completed" : "waiting"}</td>
                <td class="d-flex gap-2">
                  <button class="edit-btn" data-index="${index}"><i class="fa-solid fa-pen"></i></button>
                  <button class="delete-btn" data-index="${index}">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                  <button class="status-btn btn btn-info" data-index="${index}">
                    ${task.taskStatus ? " Waiting" : " Done"}
                  </button>
                </td>
            </tr>
        `;
  });
  attachDeleteEvents();
}
displayTasks(tasks);

function addNewTask(e) {
  e.preventDefault();

  let nameValue = nameInput.value.trim();
  let descValue = descInput.value.trim();

  if (!nameValue || !descValue) {
    alert("Please complete the fields");
    return;
  }

  if (editIndex !== null) {
    tasks[editIndex].taskName = nameValue;
    tasks[editIndex].taskDesc = descValue;

    editIndex = null;
    taskBtn.textContent = "Add Task";
  } else {
    let newTask = {
      taskName: nameValue,
      taskDesc: descValue,
      taskStatus: false,
    };

    tasks.push(newTask);
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);

  nameInput.value = "";
  descInput.value = "";
}

function filterTasks(taskCategory) {
  if (taskCategory === "completed") {
    let completedTasks = tasks.filter((task, index) => {
      return task.taskStatus === true;
    });
    displayTasks(completedTasks);
  } else {
    let waitingTasks = tasks.filter((task, index) => {
      return task.taskStatus === false;
    });
    displayTasks(waitingTasks);
  }
}

function deleteTasks() {
  tasks.splice(0, tasks.length);
  localStorage.clear();
  displayTasks(tasks);
}

function editTask(index) {
  let task = tasks[index];

  nameInput.value = task.taskName;
  descInput.value = task.taskDesc;

  editIndex = index;

  taskBtn.textContent = "Update Task";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

function toggleStatus(index) {
  tasks[index].taskStatus = !tasks[index].taskStatus;

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

function attachDeleteEvents() {
  let editBtns = document.querySelectorAll(".edit-btn");
  let deleteBtns = document.querySelectorAll(".delete-btn");
  let statusBtns = document.querySelectorAll(".status-btn");

  editBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      editTask(btn.dataset.index);
    });
  });

  deleteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      let index = btn.dataset.index;
      deleteTask(index);
    });
  });

  statusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleStatus(btn.dataset.index);
    });
  });
}

document.querySelector("form").addEventListener("submit", addNewTask);

document.querySelector("#All").addEventListener("click", () => {
  displayTasks(tasks);
});
document.querySelector("#Completed").addEventListener("click", () => {
  filterTasks("completed");
});
document.querySelector("#Waiting").addEventListener("click", () => {
  filterTasks("waiting");
});
document.querySelector("#deleting").addEventListener("click", () => {
  deleteTasks();
});
