// src/utils/storage.js

// Get all users from localStorage
export function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

export function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

// Default admin user
export function initAdmin() {
  const users = getUsers();
  const adminExists = users.some(u => u.username === "admin");
  if (!adminExists) {
    users.push({ username: "admin", password: "1234", isAdmin: true });
    localStorage.setItem("users", JSON.stringify(users));
  }
}
