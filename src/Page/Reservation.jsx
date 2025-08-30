import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { FaUserAlt, FaCalendarAlt, FaClock, FaUsers } from "react-icons/fa";

// Reservation Page Component
const ReservationPage = () => {
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(1);

  // Handle date change in calendar
  const handleDateChange = (newDate) => {
    setDate(newDate);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !date || !time || !guests) {
      alert("Please fill in all fields.");
      return;
    }
    alert(`Reservation confirmed for ${name} on ${date.toLocaleDateString()} at ${time} for ${guests} guests.`);
  };

  return (
    <div className="min-h-screen flex justify-center items-center pt-20 px-4">
      <div className="max-w-3xl w-full bg-white rounded-lg shadow-lg p-10">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-6">Reserve Your Table</h2>

        <form onSubmit={handleSubmit}>
          {/* User Name */}
          <div className="mb-6">
            <label htmlFor="name" className="block text-lg font-semibold text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-lg font-semibold text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          {/* Guests */}
          <div className="mb-6">
            <label htmlFor="guests" className="block text-lg font-semibold text-gray-700 mb-2">
              Number of Guests
            </label>
            <input
              type="number"
              id="guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              min="1"
              max="20"
              required
              className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Date Picker */}
          <div className="mb-6">
            <label htmlFor="date" className="block text-lg font-semibold text-gray-700 mb-2">
              Select Reservation Date
            </label>
            <Calendar
              onChange={handleDateChange}
              value={date}
              minDate={new Date()}
              className="w-full rounded-lg shadow-sm border-2 border-gray-300"
            />
          </div>

          {/* Time Picker */}
          <div className="mb-6">
            <label htmlFor="time" className="block text-lg font-semibold text-gray-700 mb-2">
              Choose a Time
            </label>
            <select
              id="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a time</option>
              <option value="6:00 PM">6:00 PM</option>
              <option value="7:00 PM">7:00 PM</option>
              <option value="8:00 PM">8:00 PM</option>
              <option value="9:00 PM">9:00 PM</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="text-lg py-4 hover:bg-gradient-to-r hover:from-yellow-400 hover:via-orange-500 hover:to-red-500 w-full bg-gradient-to-r from-yellow-500 via-orange-600 to-red-600 text-white mpy-4 rounded-lg font-semibold shadow-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}  >
              Confirm Reservation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReservationPage;
