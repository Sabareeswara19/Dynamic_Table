const form = document.getElementById("userForm");
const tableBody = document.getElementById("tableBody");
const users = JSON.parse(localStorage.getItem("users")) || [];

let editingId = null;

renderTable();

function handleUserEdit(id) {
  const editUser = users.find((u) => u.id === id);

  if (!editUser) return;

  document.getElementById("fname").value = editUser.firstName;
  document.getElementById("lname").value = editUser.lastName;
  document.getElementById("email").value = editUser.email;

  document.querySelector(
    `input[name=gender][value="${editUser.gender}"]`,
  ).checked = true;

  editingId = id;
}

function renderTable() {
  tableBody.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${user.firstName}</td>
        <td>${user.lastName}</td>
        <td>${user.email}</td>
        <td>${user.gender}</td>
        <td>
            <button onclick="handleUserEdit(${user.id})">Edit</button>
            <button onclick="handleUserDelete(${user.id})">Delete</button>
        </td>
    `;

    tableBody.appendChild(row);
  });
}

function handleUserDelete(id) {
  const index = users.findIndex((u) => u.id === id);

  if (index !== -1) {
    users.splice(index, 1);
  }
  updateLocalStorage();
  renderTable();
}

function updateLocalStorage(){
  localStorage.setItem("users",JSON.stringify(users));
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("fname").value;
  const lastName = document.getElementById("lname").value;
  const email = document.getElementById("email").value;

  const genderEl = document.querySelector('input[name="gender"]:checked');
  const gender = genderEl ? genderEl.value : "Not Selected";

  let duplicate = users.find((u) => u.email === email && u.id !== editingId);

  if (duplicate) {
    alert("User already Existed");
    return;
  }

  if (editingId !== null) {
    const user = users.find((u) => u.id === editingId);
    //here  find was returning object reference not a copy so, the changes will directly updated in the org obj

    if (user) {
      user.firstName = firstName;
      user.lastName = lastName;
      user.email = email;
      user.gender = gender;
    }
    editingId = null;
  } else {
    const newUser = {
      id: Date.now(),
      firstName: firstName,
      lastName: lastName,
      email: email,
      gender: gender,
    };
    users.push(newUser);
  }
  updateLocalStorage();
  renderTable();
  form.reset();
});
