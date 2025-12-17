// src/components/HeroImage.jsx
import React, { useState } from "react";
import bgImage from "../assets/image.jpg"; // apna background image
import DaySelector from "./DaySelector";
import HabitList from "./HabitList";

export default function HeroImage() {
  const [selectedDate, setSelectedDate] = useState("");
  const [habits, setHabits] = useState([]);

  const handleAddHabit = () => {
    if (!selectedDate) return alert("Please select a date first!");
    const habitName = prompt("Enter habit name:");
    if (habitName) {
      setHabits(prev => [...prev, { name: habitName, date: selectedDate }]);
    }
  };

  return (
    <section
      className="relative w-screen h-screen bg-cover bg-center flex flex-col items-center justify-center text-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
          Build Better Habits, Live a Healthier Life
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-6">
          Track your daily habits and achieve wellness goals one step at a time.
        </p>

        {/* Day Selector */}
        <DaySelector selectedDate={selectedDate} onChange={setSelectedDate} />

        {/* Add Habit Button */}
        {selectedDate && (
          <button
            onClick={handleAddHabit}
             className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
          >
            Add Habit for {selectedDate}
          </button>
        )}

        {/* Habit List */}
        {selectedDate && (
          <HabitList habits={habits.filter(h => h.date === selectedDate)} />
        )}
      </div>
    </section>
  );
}
