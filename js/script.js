// Store tasks in an array
let tasks = [];

// DOM Elements
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');

// Event Listeners
addTaskBtn.addEventListener('click', addTask);
taskList.addEventListener('click', handleTaskActions);

// Add a new task
function addTask() {
  const taskName = taskInput.value.trim();
  if (!taskName) return;

  const task = {
    id: Date.now(),
    name: taskName,
    completed: false
  };

  tasks.push(task);
  taskInput.value = '';
  renderTasks();
}

// Render all tasks
function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    li.className = task.completed ? 'completed' : '';

    li.innerHTML = `
      <span>${task.name}</span>
      <div class="task-actions">
        <button class="toggle-btn">Toggle</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Handle task buttons
function handleTaskActions(e) {
  const btn = e.target;
  const li = btn.closest('li');
  if (!li) return;

  const taskId = Number(li.dataset.id);

  if (btn.classList.contains('toggle-btn')) {
    toggleTask(taskId);
  } else if (btn.classList.contains('delete-btn')) {
    deleteTask(taskId);
  }
}

// Toggle task completion
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

// check if all tasks are done
setInterval(() => {
  if (tasks.length > 0 && tasks.every(task => task.completed)) {
    console.log('All tasks done!');
  }
}, 10000);
