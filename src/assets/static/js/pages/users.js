// API endpoint (free fake API for testing)
const USERS_API = 'https://jsonplaceholder.typicode.com/users';

let allUsers = [];      // all users from the API
let sortAscending = true;

const $ = (id) => document.getElementById(id);

// 1. Fetch users from the API
async function fetchUsers() {
  try {
    const response = await fetch(USERS_API);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    allUsers = await response.json();
    $('users-loading').classList.add('d-none');
    $('users-table-wrap').classList.remove('d-none');
    renderTable(allUsers);
  } catch (error) {
    console.error('Could not load users:', error);
    $('users-loading').classList.add('d-none');
    $('users-error').classList.remove('d-none');
  }
}

// 2. Show users in the table
function renderTable(users) {
  $('user-count').textContent = users.length;
  $('users-empty').classList.toggle('d-none', users.length > 0);

  $('users-tbody').innerHTML = users
    .map(
      (u) => `
      <tr>
        <td class="fw-bold">${u.name}</td>
        <td>${u.email}</td>
        <td>${u.address.city}</td>
        <td>${u.company.name}</td>
        <td><a href="https://${u.website}" target="_blank" rel="noopener">${u.website}</a></td>
      </tr>`
    )
    .join('');
}

// 3. Search: filter users while typing
function handleSearch() {
  const text = $('user-search').value.toLowerCase().trim();
  const filtered = allUsers.filter((u) =>
    [u.name, u.email, u.address.city, u.company.name]
      .join(' ')
      .toLowerCase()
      .includes(text)
  );
  renderTable(filtered);
}

// 4. Sort by name when the "Name" header is clicked
function handleSort() {
  sortAscending = !sortAscending;
  allUsers.sort((a, b) =>
    sortAscending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );
  handleSearch(); // re-apply current search after sorting
}

// 5. Start
function init() {
  $('user-search').addEventListener('input', handleSearch);
  $('sort-name').addEventListener('click', handleSort);
  fetchUsers();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}