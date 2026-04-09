let tasks = [];
let filter = "all";

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") {
    alert("Task cannot be empty!");
    return;
  }

  tasks.push({ text: text, completed: false });
  input.value = "";
  displayTasks();
}

function displayTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task.text;
    span.classList.add("task");

    if (task.completed) {
      span.classList.add("completed");
    }

    span.onclick = () => toggleTask(index);

    let del = document.createElement("span");
    del.textContent = "❌";
    del.classList.add("delete");
    del.onclick = (e) => {
      e.stopPropagation();
      deleteTask(index);
    };

 let edit = document.createElement("span");
edit.textContent = "✏️";
edit.style.marginLeft = "10px";
edit.style.cursor = "pointer";

edit.onclick = (e) => {
  e.stopPropagation();
  editTask(index);
};

    li.appendChild(span);
    li.appendChild(edit);
    li.appendChild(del);

    list.appendChild(li);
  });



}
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

function filterTasks(type) {
  filter = type;
  displayTasks();
}
function editTask(index){
  let newTask=prompt("Edit Your Task:",tasks[index].text);
  if (newTask==null) return;
  newTask=newTask.trim();
  if(newTask==""){
    alert("Task cannot be empty!");
    return;

  }
 tasks[index].text=newTask;
 displayTasks();
}