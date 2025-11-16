const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();
    const dateTime = taskDate.value;

    if (text === "") {
        alert("Enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div>
            <span class="task-text">${text}</span>
            <span class="date">${dateTime ? dateTime : ""}</span>
        </div>

        <div class="buttons">
            <button class="done-btn">✔</button>
            <button class="edit-btn">✎</button>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    taskList.appendChild(li);

    // Clear inputs
    taskInput.value = "";
    taskDate.value = "";

    // Button actions
    li.querySelector(".done-btn").addEventListener("click", () => {
        li.querySelector(".task-text").classList.toggle("completed");
    });

    li.querySelector(".edit-btn").addEventListener("click", () => {
        const newText = prompt("Edit task:", li.querySelector(".task-text").textContent);
        if (newText !== null && newText.trim() !== "") {
            li.querySelector(".task-text").textContent = newText;
        }
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });
}