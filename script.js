const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task Function
function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Task Name
    const span = document.createElement("span");
    span.textContent = taskText;

    // Buttons container
    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("task-buttons");

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.addEventListener("click", () => {
        span.classList.toggle("completed");
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);

    taskInput.value = "";
}

// Add Button Click
addBtn.addEventListener("click", addTask);

// Enter Key
taskInput.addEventListener("keypress", (event) => {
    if(event.key === "Enter"){
        addTask();
    }
});