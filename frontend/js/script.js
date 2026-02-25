const API_URL = "http://127.0.0.1:8000/tasks/";

document.getElementById("taskForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const task = {
        title: title.value,
        description: description.value,
        priority: priority.value,
        status: status.value
    };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
    });

    loadTasks();
});

async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${task.title}</strong> - ${task.status} - ${task.priority}
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        list.appendChild(li);
    });
}

async function deleteTask(id) {
    await fetch(API_URL + id, { method: "DELETE" });
    loadTasks();
}

loadTasks();
