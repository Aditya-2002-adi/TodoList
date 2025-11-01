const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (!taskText) return alert("Please enter a task!");

  const li = document.createElement("li");
  li.className = "list-group-item";
  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <div>
      <button class="btn btn-success btn-sm me-2 done-btn">Done</button>
      <button class="btn btn-danger btn-sm delete-btn">Delete</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = "";

  li.querySelector(".done-btn").addEventListener("click", () => {
    li.querySelector(".task-text").classList.toggle("done");
  });

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });
});