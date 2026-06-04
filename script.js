localStorage.clear();

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 💾 Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🔍 Render + Search combined
function renderTasks() {

    let taskList = document.getElementById("taskList");
    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    taskList.innerHTML = "";

    // 🔍 SEARCH LOGIC
    let filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchValue)
    );

    document.getElementById("taskCount").innerText =
        "Total Tasks: " + filteredTasks.length;

    filteredTasks.forEach((task, index) => {

        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.innerText = task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";

        editBtn.onclick = function () {
            let updatedTask = prompt("Edit Task", task.text);

            if (updatedTask) {
                task.text = updatedTask;
                saveTasks();
                renderTasks();
            }
        };

        let completeBtn = document.createElement("button");
        completeBtn.innerText = "Complete";

        completeBtn.onclick = function () {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = function () {
            tasks.splice(tasks.indexOf(task), 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(taskText);
        li.appendChild(editBtn);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// ➕ Add Task
function addTask() {

    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// 🔄 Live search trigger
document.getElementById("searchInput").addEventListener("input", renderTasks);

// 🚀 initial render
renderTasks();