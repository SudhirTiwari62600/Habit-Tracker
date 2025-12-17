import React from "react";

export default function DaySelector({ selectedDate, onChange }) {
  return (
    <input
      type="date"
      value={selectedDate}
      onChange={(e) => onChange(e.target.value)}
      className="p-2 border rounded bg-white text-black"
    />
  );
}
