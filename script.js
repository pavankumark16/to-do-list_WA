document.getElementById('addBtn').addEventListener('click', addTask);

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskText;

  // Mark complete on click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Delete button with Font Awesome icon
  const delBtn = document.createElement('button');
  delBtn.classList.add('delete-btn');
  delBtn.innerHTML = '<i class="fas fa-trash"></i>';
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(delBtn);
  document.getElementById('taskList').appendChild(li);

  taskInput.value = '';
}
// Dark/Light Mode Toggle
const modeSwitch = document.getElementById('modeSwitch');
modeSwitch.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});

