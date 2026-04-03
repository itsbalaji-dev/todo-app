const inp = document.querySelector(".todo-input");
const btn = document.querySelector(".add-todo");
const list = document.querySelector(".todo-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTodo() {
  list.innerHTML = "";

  const reset = document.querySelector(".reset");

  if (tasks.length === 0) {
    reset.style.display = "none";
  } else {
    reset.style.display = "block";
  }
  if (tasks.length === 0) {
    list.innerHTML = `
    <div class="empty-state">
    <button class="plus-btn">+</button>
      <p>Add your tasks</p>
    </div>
  `;
    document.querySelector(".plus-btn").addEventListener("click", function () {
      inp.focus();
    });
    return;
  }
  tasks.forEach(function (task, index) {
    let li = document.createElement("li");
    let span = document.createElement("span");
    let checkbox = document.createElement("input");
    let deletedbtn = document.createElement("button");
    let editbtn = document.createElement("button");
    editbtn.classList.add("edit-btn");
    editbtn.innerHTML = '<i class="fa-solid fa-pen"></i>';

    span.textContent = task.text;

    span.style.cursor = "pointer";
    span.addEventListener("click", function () {
      checkbox.checked = !checkbox.checked;
      tasks[index].completed = checkbox.checked;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        span.style.color = "grey";
      } else {
        span.style.textDecoration = "none";
        span.style.color = "white";
      }
    });
    // editbtn.textContent = "Edit";
    checkbox.classList.add("todo-checkbox");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    if (checkbox.checked) {
      span.style.textDecoration = "line-through";
      span.style.color = "grey";
    }
    checkbox.addEventListener("change", function () {
      tasks[index].completed = checkbox.checked;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      if (checkbox.checked) {
        span.style.textDecoration = "line-through";
        span.style.color = "grey";
      } else {
        span.style.textDecoration = "none";
        span.style.color = "white";
      }
    });

    editbtn.addEventListener("click", function () {
      let newText = prompt("Edit Your Text:", task.text);
      if (newText && newText.trim()) {
        tasks[index].text = newText.trim();
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTodo();
      }
    });

    deletedbtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deletedbtn.classList.add("delete-btn");

    deletedbtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTodo();
    });
    list.append(li);
    li.append(span);
    li.prepend(checkbox);
    li.append(editbtn);
    li.append(deletedbtn);
  });
  inp.value = "";
}
inp.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    btn.click();
  }
});
btn.addEventListener("click", function () {
  let todoText = inp.value.trim();
  if (!todoText) return;
  tasks.push({ text: todoText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTodo();
});
document.querySelector(".reset").addEventListener("click", function () {
  tasks = [];
  localStorage.clear();
  renderTodo();
});
renderTodo();
