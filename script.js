let input = document.getElementById("input");
let addBtn = document.getElementById("add-btn");
let taskList = document.getElementById("task-list");

addBtn.addEventListener("click", function () {
  let task = input.value;

  if (task === "") {
    return;
  }

  let li = document.createElement("li");
  li.textContent = task;

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  input.value = "";
});
input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});
