const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Add task
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

// Add task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  // Create li element
  const li = document.createElement('li');
  li.textContent = taskText;

  // ✅ Mark complete on click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');  // <-- toggle "done" style
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent toggle when clicking delete
    li.remove();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = '';
}

// function addTask() {
//   const taskText = taskInput.value.trim();
//   if (taskText === '') return;

//   // Create li element
//   const li = document.createElement('li');
//   li.textContent = taskText;

//   // Mark complete on click
//   li.addEventListener('click', () => {
//     li.classList.toggle('completed');
//   });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent toggle on delete
    li.remove();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = '';
}
