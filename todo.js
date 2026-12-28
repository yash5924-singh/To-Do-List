// Get Logged-in Demo User

let loggedInUser = null;

try {
    loggedInUser = JSON.parse(
        localStorage.getItem("demoLoggedInUser")
    );
} catch (error) {
    loggedInUser = null;
}


// Check Login

if (!loggedInUser || !loggedInUser.email) {

    window.location.replace("index.html");

} else {

    document.getElementById("welcomeUser").innerText =
        "Welcome, " + loggedInUser.name;
}


// Create Separate Task Key for Every User

let taskKey = loggedInUser && loggedInUser.email
    ? "demo_tasks_" + loggedInUser.email
    : null;


// Get Saved Tasks

let tasks = taskKey
    ? JSON.parse(localStorage.getItem(taskKey)) || []
    : [];


// Get HTML Elements

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let taskError = document.getElementById("taskError");


// Save Tasks in LocalStorage

function saveTasks() {

    if (taskKey) {

        localStorage.setItem(
            taskKey,
            JSON.stringify(tasks)
        );
    }
}


// Add Task

function addTask() {

    if (!taskKey) {
        return;
    }

    let task = taskInput.value.trim();

    taskError.innerText = "";

    if (task === "") {

        taskError.innerText = "Please enter your task";

        return;
    }

    let taskData = {
        text: task,
        completed: false
    };

    tasks.push(taskData);

    saveTasks();

    displayTasks();

    taskInput.value = "";
}


// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        // Create List Item

        let li = document.createElement("li");

        li.className = "task-item";


        // Create Checkbox

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function () {

            checkTask(index);

        });


        // Create Task Text

        let span = document.createElement("span");

        span.innerText = task.text;

        span.className = "task-text";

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


        // Add Elements to List Item

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(editBtn);

        li.appendChild(deleteBtn);


        // Add List Item to Task List

        taskList.appendChild(li);

    });
}


// Delete Task

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}


// Edit Task

function editTask(index) {

    let updatedTask = prompt(
        "Edit your task",
        tasks[index].text
    );

    if (updatedTask !== null && updatedTask.trim() !== "") {

        tasks[index].text = updatedTask.trim();

        saveTasks();

        displayTasks();
    }
}


// Complete or Incomplete Task

function checkTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();
}


// Logout User

function logoutUser() {

    localStorage.removeItem("demoLoggedInUser");

    alert("Logout Successfully");

    window.location.replace("index.html");
}


// Display Saved Tasks

if (taskKey) {

    displayTasks();
}