// ===================================
// TaskFlow - To-Do List Application
// ===================================

// Selecting HTML Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const emptyMessage = document.getElementById("emptyMessage");
const clearCompleted = document.getElementById("clearCompleted");
const currentDate = document.getElementById("currentDate");

const filterButtons = document.querySelectorAll(".filter-btn");

const formError = document.getElementById("formError");
const emptyTitle = document.getElementById("emptyTitle");
const emptyText = document.getElementById("emptyText");

// Messages shown when the list is empty, depending on the active filter
const emptyMessages = {
    all: ["No tasks yet!", "Add your first task and start being productive."],
    pending: ["All caught up!", "You have no pending tasks."],
    completed: ["Nothing completed yet", "Finish a task and it will show up here."]
};

// Application Data
let tasks = [];
let currentFilter = "all";

// Load saved tasks safely
try {
    const savedTasks = JSON.parse(localStorage.getItem("taskflowTasks"));

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks.filter(task =>
            task &&
            typeof task.text === "string" &&
            typeof task.completed === "boolean" &&
            typeof task.id === "string"
        );
    }
} catch (error) {
    tasks = [];
}

// Display Current Date
currentDate.textContent = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
});

// Save Tasks in Local Storage
function saveTasks() {
    try {
        localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
    } catch (error) {
        // Storage may be blocked (private mode / full). The app keeps working for this session.
    }
}

// Show / hide the inline validation message
function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
    taskInput.classList.add("invalid");
}

function hideError() {
    formError.hidden = true;
    taskInput.classList.remove("invalid");
}

// Add New Task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        showError("Please enter a task before adding it.");
        taskInput.focus();
        return;
    }

    hideError();

    const newTask = {
        id: (crypto.randomUUID
            ? crypto.randomUUID()
            : Date.now().toString() + Math.random().toString(36).slice(2)),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();

    taskInput.value = "";
    renderTasks();
    taskInput.focus();
});

// Clear the error as soon as the user starts typing again
taskInput.addEventListener("input", hideError);

// Display Tasks
function renderTasks() {
    taskList.replaceChildren();

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "pending") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    // Empty-state message that matches the current filter
    const [title, text] = emptyMessages[currentFilter];
    emptyTitle.textContent = title;
    emptyText.textContent = text;
    emptyMessage.hidden = filteredTasks.length !== 0;

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        li.dataset.id = task.id;

        if (task.completed) li.classList.add("completed");

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", `Mark "${task.text}" as completed`);

        // Task Text
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.setAttribute("aria-label", `Delete "${task.text}"`);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateStatistics();
}

// Event Delegation - Complete Task
taskList.addEventListener("change", function(event) {
    if (event.target.classList.contains("task-checkbox")) {
        const taskItem = event.target.closest(".task-item");
        const taskId = taskItem.dataset.id;

        tasks = tasks.map(task => {
            if (task.id === taskId) {
                return { ...task, completed: event.target.checked };
            }
            return task;
        });

        saveTasks();
        renderTasks();
    }
});

// Event Delegation - Delete Task
taskList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const taskItem = event.target.closest(".task-item");
        const taskId = taskItem.dataset.id;

        tasks = tasks.filter(task => task.id !== taskId);

        saveTasks();
        renderTasks();
    }
});

// Filter Tasks
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });
        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");

        renderTasks();
    });
});

// Clear Completed Tasks
clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

// Update Task Statistics
function updateStatistics() {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    // Nothing to clear -> disable the button
    clearCompleted.disabled = completed === 0;
}

// Initial Display
renderTasks();
