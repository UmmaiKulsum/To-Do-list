const addBtn = document.getElementById('addBtn');
const taskTable = document.querySelector('#taskTable tbody');

addBtn.addEventListener('click', addTask);

function addTask() {
  const name = document.getElementById('taskName').value.trim();
  const start = document.getElementById('startDate').value;
  const due = document.getElementById('dueDate').value;
  const priority = document.getElementById('priority').value;

  if (!name || !start || !due) {
    alert('Please fill all fields.');
    return;
  }

  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${name}</td>
    <td>${start}</td>
    <td>${due}</td>
    <td class="priority-${priority}">${priority}</td>
    <td class="status-pending">Pending</td>
    <td>
      <button class="action-btn edit-btn">Edit</button>
      <button class="action-btn delete-btn">Delete</button>
    </td>
  `;

  const editBtn = row.querySelector('.edit-btn');
  const deleteBtn = row.querySelector('.delete-btn');
  const statusCell = row.querySelector('td:nth-child(5)');

  row.addEventListener('click', (e) => {
    if(e.target === statusCell){
      if(statusCell.textContent === 'Pending'){
        statusCell.textContent = 'Completed';
        statusCell.className = 'status-completed';
      } else {
        statusCell.textContent = 'Pending';
        statusCell.className = 'status-pending';
      }
    }
  });

  editBtn.addEventListener('click', () => editTask(row));
  deleteBtn.addEventListener('click', () => row.remove());

  taskTable.appendChild(row);

  // Clear inputs
  document.getElementById('taskName').value = '';
  document.getElementById('startDate').value = '';
  document.getElementById('dueDate').value = '';
  document.getElementById('priority').value = 'Medium';
}

function editTask(row) {
  const cells = row.querySelectorAll('td');
  document.getElementById('taskName').value = cells[0].textContent;
  document.getElementById('startDate').value = cells[1].textContent;
  document.getElementById('dueDate').value = cells[2].textContent;
  document.getElementById('priority').value = cells[3].textContent;

  row.remove();
}
