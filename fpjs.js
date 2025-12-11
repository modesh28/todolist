// ---------------------------
// Save tasks to LocalStorage
// ---------------------------
function saveTasks() {
  let allTasks = [];

  document.querySelectorAll(".task").forEach(task => {
    let text = task.querySelector("span").textContent;
    let done = task.classList.contains("done");

    allTasks.push({ text: text, done: done });
  });

  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

// ---------------------------
// Load tasks on page start
// ---------------------------
function loadTasks() {
  let stored = localStorage.getItem("tasks");
  if (!stored) return;

  JSON.parse(stored).forEach(item => {
    createTask(item.text, item.done);
  });
}

// ---------------------------
// Create a task
// ---------------------------
function createTask(text, isDone = false) {

  let dt = document.createElement("div");
  dt.className = "task";
  if (isDone) dt.classList.add("done");

  let textSpan = document.createElement("span");
  textSpan.textContent = text;

  let btnsBox = document.createElement("div");
  btnsBox.className = "btns-box";

  // DELETE BUTTON
  let deletebtn = document.createElement("button");
  deletebtn.style.backgroundImage = "url('del.jpg')";
  deletebtn.addEventListener("click", function () {
    dt.remove();
    saveTasks();
  });

  // EDIT BUTTON
  let editbtn = document.createElement("button");
  editbtn.style.backgroundImage = "url('edit.png')";
  editbtn.addEventListener("click", function () {
    let newValue = prompt("اكتب المهمة الجديدة:", textSpan.textContent);
    if (newValue) {
      textSpan.textContent = newValue;
      saveTasks();
    }
  });

  // DONE BUTTON
  let donebtn = document.createElement("button");
  donebtn.style.backgroundImage = "url('done.png')";
  donebtn.addEventListener("click", function () {
    dt.classList.toggle("done");
    saveTasks();
  });

  // Add buttons
  btnsBox.appendChild(deletebtn);
  btnsBox.appendChild(editbtn);
  btnsBox.appendChild(donebtn);

  dt.appendChild(textSpan);
  dt.appendChild(btnsBox);

  document.getElementById("div2").appendChild(dt);
}

// ---------------------------
// Add new task
// ---------------------------
document.getElementById("fbtn").addEventListener("click", function () {
  let newtask = prompt("ما هي مهمتك الجديدة؟");
  if (!newtask) return;

  createTask(newtask, false);
  saveTasks();
});

// ---------------------------
// Load tasks when page opens
// ---------------------------
loadTasks();
