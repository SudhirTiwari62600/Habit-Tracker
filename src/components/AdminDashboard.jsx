import React from "react";
import { getUsers } from "../utils/storage";

export default function AdminDashboard() {
  const users = getUsers();
  return (
    <div className="p-6 mt-6 bg-gray-100 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Admin Dashboard</h2>
      <p>Total Registered Users: <strong>{users.length}</strong></p>

      <ul className="mt-3 list-disc pl-6">
        {users.map((u, i) => (
          <li key={i}>{u.username} {u.isAdmin && "(Admin)"}</li>
        ))}
      </ul>
    </div>
  );
}
