import React from "react";

export default function HabitList({ habits }) {
  if (!habits || habits.length === 0) return <p className="text-white mt-4">No habits tracked yet.</p>;

  return (
    <ul className="space-y-3 mt-4">
      {habits.map((habit, idx) => (
        <li key={idx} className="p-3 bg-green-100 rounded shadow text-black">
          {habit.name}
        </li>
      ))}
    </ul>
  );
}
