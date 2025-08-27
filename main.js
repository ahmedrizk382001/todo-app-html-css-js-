const inputBox = document.getElementById("input-box");
const taskList = document.getElementById("task-list");


function addTask() {
    if(inputBox.value === ""){
        alert("Add task to continue");
    } else {
        let task = document.createElement("li");
        task.innerHTML = inputBox.value;
        let clearIcon = document.createElement("span");
        clearIcon.innerHTML = "\u00d7"
        task.appendChild(clearIcon);
        taskList.appendChild(task);
        saveTasks();
    }
    inputBox.value = "";
}

taskList.addEventListener("click", function(e) {
    if(e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
    saveTasks();
}, false);

function saveTasks() {
    window.localStorage.setItem("tasks", taskList.innerHTML);
}

function showTasks() {
    taskList.innerHTML = window.localStorage.getItem("tasks");
}

showTasks();