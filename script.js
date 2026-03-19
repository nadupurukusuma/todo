window.onload = function () {
    loadTasks();
    startClock();
};

function addTask() {
    let text = document.getElementById("taskInput").value.trim();
    let priority = document.getElementById("priority").value;
    let date = document.getElementById("dueDate").value;

    if (text === "") {
        alert("Enter a task!");
        return;
    }

    createTask(text, priority, date, false);
    saveTasks();

    document.getElementById("taskInput").value = "";
}

function createTask(text, priority, date, completed) {
    let li = document.createElement("li");
    li.classList.add(priority.toLowerCase());

    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task-text");

    taskDiv.innerHTML = `
        <strong>${text}</strong><br>
        <small>${priority} | ${date || "No Date"}</small>
    `;

    if (completed) taskDiv.classList.add("completed");

    taskDiv.onclick = function () {
        taskDiv.classList.toggle("completed");
        saveTasks();
    };

    let delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.classList.add("delete-btn");

    delBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    li.appendChild(taskDiv);
    li.appendChild(delBtn);

    document.getElementById("taskList").appendChild(li);
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        let text = li.querySelector("strong").textContent;
        let details = li.querySelector("small").textContent.split("|");

        tasks.push({
            text: text,
            priority: details[0].trim(),
            date: details[1].trim(),
            completed: li.querySelector(".task-text").classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.priority, task.date, task.completed);
    });
}

function filterTasks(type) {
    let tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {
        let completed = task.querySelector(".task-text").classList.contains("completed");

        if (type === "all") task.style.display = "flex";
        else if (type === "completed") task.style.display = completed ? "flex" : "none";
        else task.style.display = !completed ? "flex" : "none";
    });
}

function startClock() {
    setInterval(() => {
        let now = new Date();
        document.getElementById("clock").textContent = now.toLocaleTimeString();
    }, 1000);
}