const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const taskTime = document.getElementById("task-time");
const taskList = document.getElementById("task-list");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    const taskDateTime = document.createElement("small");
    if (task.date || task.time) {
      taskDateTime.textContent = `${task.date || ""} ${task.time || ""}`.trim();
    }

    taskInfo.appendChild(taskText);
    if (taskDateTime.textContent) taskInfo.appendChild(taskDateTime);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Complete";
    completeBtn.className = "action-btn";
    completeBtn.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "action-btn";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit task:", task.text);
      if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
      }
    });

    // Set Date/Time button
    const setDateTimeBtn = document.createElement("button");
    setDateTimeBtn.textContent = "Set Date/Time";
    setDateTimeBtn.className = "action-btn";
    setDateTimeBtn.addEventListener("click", () => {
      const newDate = prompt("Set date (YYYY-MM-DD):", task.date || "");
      const newTime = prompt("Set time (HH:MM):", task.time || "");
      tasks[index].date = newDate || "";
      tasks[index].time = newTime || "";
      saveTasks();
      renderTasks();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "action-btn";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(setDateTimeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskInfo);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTask = {
    text: taskInput.value.trim(),
    completed: false,
    date: taskDate.value,
    time: taskTime.value,
  };

  if (newTask.text === "") return;

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskDate.value = "";
  taskTime.value = "";
});

renderTasks();
