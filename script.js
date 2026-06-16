const taskInput =
  document.getElementById("taskInput");

const addTaskBtn =
  document.getElementById("addTaskBtn");

const taskList =
  document.getElementById("taskList");

const filterButtons =
  document.querySelectorAll(".filter-btn");

const taskCounter =
  document.getElementById("taskCounter");

const clearCompletedBtn =
  document.getElementById(
    "clearCompleted"
  );

const STORAGE_KEY =
  "todoTasks";

let tasks =
  JSON.parse(
    localStorage.getItem(
      STORAGE_KEY
    )
  ) || [];

let currentFilter = "all";

function saveTasks() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
  );
}

function updateCounter() {
  const activeTasks =
    tasks.filter(
      task => !task.completed
    ).length;

  taskCounter.textContent =
    `${activeTasks} active task${
      activeTasks !== 1 ? "s" : ""
    }`;
}

function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks =
    currentFilter === "active"
      ? tasks.filter(
          task => !task.completed
        )
      : currentFilter ===
        "completed"
      ? tasks.filter(
          task => task.completed
        )
      : tasks;

  if (!filteredTasks.length) {
    taskList.innerHTML = `
      <li class="empty-message">
        📝 No tasks available
      </li>
    `;

    updateCounter();
    return;
  }

  filteredTasks.forEach(task => {
    const li =
      document.createElement("li");

    li.className = "task-item";
    li.dataset.id = task.id;

    li.innerHTML = `
      <div class="task-left">
        <input
          type="checkbox"
          class="toggle-complete"
          ${
            task.completed
              ? "checked"
              : ""
          }
        >

        <span class="task-text ${
          task.completed
            ? "completed"
            : ""
        }">
          ${task.text}
        </span>
      </div>

      <div class="actions">
        <button class="edit-btn">
          Edit
        </button>

        <button class="delete-btn">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateCounter();
}

function addTask() {
  const text =
    taskInput.value.trim();

  taskInput.classList.remove(
    "error"
  );

  if (!text) {
    taskInput.classList.add(
      "error"
    );

    taskInput.placeholder =
      "Task cannot be empty";

    return;
  }

  const duplicateTask =
    tasks.find(
      task =>
        task.text.toLowerCase() ===
        text.toLowerCase()
    );

  if (duplicateTask) {
    taskInput.value = "";
    taskInput.placeholder =
      "Task already exists";
    return;
  }

  const newTask = {
    id: crypto.randomUUID(),
    text,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.placeholder =
    "Enter a task...";
}

addTaskBtn.addEventListener(
  "click",
  addTask
);

taskInput.addEventListener(
  "keydown",
  e => {
    if (e.key === "Enter") {
      addTask();
    }
  }
);

taskList.addEventListener(
  "click",
  e => {
    const taskItem =
      e.target.closest(
        ".task-item"
      );

    if (!taskItem) return;

    const taskId =
      taskItem.dataset.id;

    const task =
      tasks.find(
        t => t.id === taskId
      );

    // Delete
    if (
      e.target.classList.contains(
        "delete-btn"
      )
    ) {
      tasks = tasks.filter(
        t => t.id !== taskId
      );

      saveTasks();
      renderTasks();
    }

    // Edit
    if (
      e.target.classList.contains(
        "edit-btn"
      )
    ) {
      const textSpan =
        taskItem.querySelector(
          ".task-text"
        );

      const input =
        document.createElement(
          "input"
        );

      input.type = "text";
      input.value =
        task.text;

      input.className =
        "edit-input";

      textSpan.replaceWith(
        input
      );

      e.target.textContent =
        "Save";

      e.target.classList.replace(
        "edit-btn",
        "save-btn"
      );
    }

    // Save
    else if (
      e.target.classList.contains(
        "save-btn"
      )
    ) {
      const input =
        taskItem.querySelector(
          ".edit-input"
        );

      const newText =
        input.value.trim();

      if (newText) {
        task.text = newText;

        saveTasks();
        renderTasks();
      }
    }
  }
);

taskList.addEventListener(
  "change",
  e => {
    if (
      e.target.classList.contains(
        "toggle-complete"
      )
    ) {
      const taskItem =
        e.target.closest(
          ".task-item"
        );

      const taskId =
        taskItem.dataset.id;

      const task =
        tasks.find(
          t => t.id === taskId
        );

      task.completed =
        e.target.checked;

      saveTasks();
      renderTasks();
    }
  }
);

filterButtons.forEach(
  button => {
    button.addEventListener(
      "click",
      () => {
        document
          .querySelector(
            ".filter-btn.active"
          )
          .classList.remove(
            "active"
          );

        button.classList.add(
          "active"
        );

        currentFilter =
          button.dataset.filter;

        renderTasks();
      }
    );
  }
);

clearCompletedBtn.addEventListener(
  "click",
  () => {
    tasks = tasks.filter(
      task => !task.completed
    );

    saveTasks();
    renderTasks();
  }
);

renderTasks();