// Get currently logged-in user

let loggedInUser = localStorage.getItem("loggedInUser");

// Check user is logged in or not

if (!loggedInUser) {
  window.location.href = "index.html"; 
} else {
  document.getElementById("welcomeUser").innerText = "Welcome, " + loggedInUser;
}

// Create separate storage key for each user

let taskKey = "tasks_" + loggedInUser;

// Get existing tasks from LocalStorage

let tasks = JSON.parse(localStorage.getItem(taskKey)) || [];

// Select HTML elements

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let taskError = document.getElementById("taskError");

// 1. Save Tasks Function

function saveTasks() {
  localStorage.setItem(taskKey, JSON.stringify(tasks));
}

// 2. Add Task Function

function addTask() {
  let task = taskInput.value.trim();

  taskError.innerText = "";

  // Check empty input

  if (task === "") {
    taskError.innerText = "Please enter your task";

    return;
  }

  // Create task object

  let taskData = {
    text: task,

    completed: false,
  };

  // Add task into array

  tasks.push(taskData);

  // Save tasks in LocalStorage

  saveTasks();

  // Display updated tasks

  displayTasks();

  // Clear input field

  taskInput.value = "";
}

// 3. Display Tasks Function

function displayTasks() {
  // Clear previous list

  taskList.innerHTML = "";

  // Display all tasks

  tasks.forEach((task, index) => {
    // Create list item

    let li = document.createElement("li");

    li.className = "task-item";

    // Create checkbox

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function () {
      checkTask(index);
    });

    // Create task text

    let span = document.createElement("span");

    span.innerText = task.text;

    span.className = "task-text";

    // Apply completed class

    if (task.completed === true) {
      span.classList.add("completed");
    }

    // Create Edit Button

    let editBtn = document.createElement("button");

    editBtn.innerText = "Edit";

    editBtn.className = "edit-btn";

    editBtn.addEventListener("click", function () {
      editTask(index);
    });

    // Create Delete Button

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
      deleteTask(index);
    });

    // Add elements inside li

    li.appendChild(checkbox);

    li.appendChild(span);

    li.appendChild(editBtn);

    li.appendChild(deleteBtn);

    // Add li inside taskList

    taskList.appendChild(li);
  });
}

// 4. Delete Task Function

function deleteTask(index) {
  tasks.splice(index, 1);

  saveTasks();

  displayTasks();
}

// 5. Edit Task Function

function editTask(index) {
  let updatedTask = prompt("Edit your task", tasks[index].text);

  // Check updated task

  if (updatedTask !== null && updatedTask.trim() !== "") {
    tasks[index].text = updatedTask.trim();

    saveTasks();

    displayTasks();
  }
}

// 6. Check / Uncheck Task Function

function checkTask(index) {
  tasks[index].completed = !tasks[index].completed;

  saveTasks();

  displayTasks();
}

// 7. Logout Function

function logoutUser() {
  localStorage.removeItem("loggedInUser");

  alert("Logout Successfully");

  window.location.href = "index.html";
}

// Display saved tasks when page loads

if (loggedInUser) {
  displayTasks();
}
