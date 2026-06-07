const API_BASE = 'http://localhost:3000';
const usersList = document.getElementById('usersList');
const userForm = document.getElementById('userForm');
const statusMessage = document.getElementById('statusMessage');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const refreshBtn = document.getElementById('refreshBtn');
const userIdInput = document.getElementById('userId');

function setStatus(message, type = 'success') {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
}

function resetForm() {
  userForm.reset();
  userIdInput.value = '';
  formTitle.textContent = 'Add New User';
  submitBtn.textContent = 'Create User';
  setStatus('');
}

async function loadUsers() {
  try {
    const response = await fetch(`${API_BASE}/users`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to load users.');
    }

    usersList.innerHTML = '';
    if (!result.data || result.data.length === 0) {
      usersList.innerHTML = '<p class="user-meta">No users found yet.</p>';
      return;
    }

    result.data.forEach((user) => {
      const card = document.createElement('article');
      card.className = 'user-card';
      card.innerHTML = `
        <div>
          <h3>${user.name}</h3>
          <p class="user-meta">${user.email}</p>
          <p class="user-meta">Age: ${user.age}</p>
        </div>
        <p class="user-meta">ID: ${user.id}</p>
        <div class="user-actions">
          <button class="small-btn" type="button" data-action="edit" data-id="${user.id}">Edit</button>
          <button class="small-btn" type="button" data-action="delete" data-id="${user.id}">Delete</button>
        </div>
      `;
      usersList.appendChild(card);
    });
  } catch (error) {
    setStatus(error.message, 'error');
  }
}

async function createOrUpdateUser(event) {
  event.preventDefault();
  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    age: Number(document.getElementById('age').value),
  };

  const id = userIdInput.value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_BASE}/users/${id}` : `${API_BASE}/users`;

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Request failed.');
    }

    setStatus(result.message, 'success');
    resetForm();
    await loadUsers();
  } catch (error) {
    setStatus(error.message, 'error');
  }
}

async function deleteUser(id) {
  try {
    const response = await fetch(`${API_BASE}/users/${id}`, { method: 'DELETE' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Delete failed.');
    setStatus(result.message, 'success');
    await loadUsers();
  } catch (error) {
    setStatus(error.message, 'error');
  }
}

async function editUser(id) {
  try {
    const response = await fetch(`${API_BASE}/users/${id}`);
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to fetch user.');

    const user = result.data;
    document.getElementById('userId').value = user.id;
    document.getElementById('name').value = user.name;
    document.getElementById('email').value = user.email;
    document.getElementById('age').value = user.age;
    formTitle.textContent = 'Update User';
    submitBtn.textContent = 'Update User';
    setStatus('Editing user. Update and save when ready.', 'success');
  } catch (error) {
    setStatus(error.message, 'error');
  }
}

usersList.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === 'delete') {
    await deleteUser(id);
  }
  if (action === 'edit') {
    await editUser(id);
  }
});

userForm.addEventListener('submit', createOrUpdateUser);
resetBtn.addEventListener('click', resetForm);
refreshBtn.addEventListener('click', loadUsers);

loadUsers();
