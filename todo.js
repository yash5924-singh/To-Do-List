

let loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);


if (!loggedInUser) {
    window.location.href = "index.html";
} else {
    document.getElementById("welcomeUser").innerText =
        "Welcome, " + loggedInUser.name;
}



let taskKey = loggedInUser
    ? "tasks_" + loggedInUser.email
    : null;


let tasks = taskKey
    ? JSON.parse(localStorage.getItem(taskKey)) || []
    : [];



let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let taskError = document.getElementById("taskError");


function saveTasks() {
    if (taskKey) {
        localStorage.setItem(taskKey, JSON.stringify(tasks));
    }
}



function addTask() {
  let task = taskInput.value.trim();

  taskError.innerText = "";



  if (task === "") {
    taskError.innerText = "Please enter your task";

    return;
  }


  let taskData = {
    text: task,

    completed: false,
  };


  tasks.push(taskData);


  saveTasks();



  displayTasks();



  taskInput.value = "";
}



function displayTasks() {


  taskList.innerHTML = "";


  tasks.forEach((task, index) => {


    let li = document.createElement("li");

    li.className = "task-item";

    

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function () {
      checkTask(index);
    });

  

    let span = document.createElement("span");

    span.innerText = task.text;

    span.className = "task-text";


    if (task.completed === true) {
      span.classList.add("completed");
    }


    let editBtn = document.createElement("button");

    editBtn.innerText = "Edit";

    editBtn.className = "edit-btn";

    editBtn.addEventListener("click", function () {
      editTask(index);
    });



    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
      deleteTask(index);
    });



    li.appendChild(checkbox);

    li.appendChild(span);

    li.appendChild(editBtn);

    li.appendChild(deleteBtn);



    taskList.appendChild(li);
  });
}



function deleteTask(index) {
  tasks.splice(index, 1);

  saveTasks();

  displayTasks();
}



function editTask(index) {
  let updatedTask = prompt("Edit your task", tasks[index].text);


  if (updatedTask !== null && updatedTask.trim() !== "") {
    tasks[index].text = updatedTask.trim();

    saveTasks();

    displayTasks();
  }
}



function checkTask(index) {
  tasks[index].completed = !tasks[index].completed;

  saveTasks();

  displayTasks();
}


function logoutUser() {
  localStorage.removeItem("loggedInUser");

  alert("Logout Successfully");

  window.location.href = "index.html";
}



if (loggedInUser) {
  displayTasks();
}
