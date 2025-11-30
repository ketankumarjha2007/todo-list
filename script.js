// Load tasks and theme on page load
window.onload = function () {
    loadTasks();
    loadTheme();
};

// ---------------- To-Do Tasks ----------------
function addTask() {
    let taskList = document.getElementById("taskList");
    let input = document.getElementById("inputTask");

    if (input.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    let taskText = input.value;
    let newTask = createTaskElement(taskText);
    taskList.appendChild(newTask);
    saveTaskToLocalStorage(taskText);

    input.value = "";
}

function createTaskElement(taskText) {
    let li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        alert("Task Deleted Successfully");
        li.remove();
        deleteTaskFromLocalStorage(taskText);
    };

    li.appendChild(deleteBtn);
    return li;
}

// LocalStorage functions
function saveTaskToLocalStorage(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let taskList = document.getElementById("taskList");
    tasks.forEach(taskText => {
        let li = createTaskElement(taskText);
        taskList.appendChild(li);
    });
}

function deleteTaskFromLocalStorage(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let updatedTasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}

// Clear All Tasks
document.getElementById("clearAll").onclick = function () {
    if (confirm("Are you sure you want to delete all tasks?")) {
        document.getElementById("taskList").innerHTML = "";
        localStorage.removeItem("tasks");
    }
};

// ---------------- Dark Mode ----------------
const themeToggle = document.getElementById("themeToggle");

themeToggle.onclick = function () {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
};

function loadTheme() {
    let theme = localStorage.getItem("theme");
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    }
}
