import React, { useState } from "react";

const CompleteCitycouncil = () => {
  // Expanded Sample Data - 20 Cities
  const cityResults = [
    { city: "Mumbai", winner: "Party A", seats: 120, totalSeats: 200, date: "July 2024" },
    { city: "Delhi", winner: "Party B", seats: 134, totalSeats: 250, date: "August 2024" },
    { city: "Bengaluru", winner: "Party C", seats: 80, totalSeats: 150, date: "June 2024" },
    { city: "Chennai", winner: "Party D", seats: 70, totalSeats: 120, date: "May 2024" },
    { city: "Kolkata", winner: "Party E", seats: 95, totalSeats: 180, date: "April 2024" },
    { city: "Hyderabad", winner: "Party F", seats: 60, totalSeats: 110, date: "March 2024" },
    { city: "Pune", winner: "Party G", seats: 85, totalSeats: 160, date: "February 2024" },
    { city: "Ahmedabad", winner: "Party H", seats: 75, totalSeats: 140, date: "January 2024" },
    { city: "Jaipur", winner: "Party I", seats: 50, totalSeats: 100, date: "December 2023" },
    { city: "Lucknow", winner: "Party J", seats: 90, totalSeats: 170, date: "November 2023" },
    { city: "Kanpur", winner: "Party K", seats: 55, totalSeats: 120, date: "October 2023" },
    { city: "Nagpur", winner: "Party L", seats: 45, totalSeats: 90, date: "September 2023" },
    { city: "Indore", winner: "Party M", seats: 65, totalSeats: 130, date: "August 2023" },
    { city: "Surat", winner: "Party N", seats: 70, totalSeats: 150, date: "July 2023" },
    { city: "Vadodara", winner: "Party O", seats: 60, totalSeats: 120, date: "June 2023" },
    { city: "Coimbatore", winner: "Party P", seats: 55, totalSeats: 100, date: "May 2023" },
    { city: "Thane", winner: "Party Q", seats: 80, totalSeats: 150, date: "April 2023" },
    { city: "Bhopal", winner: "Party R", seats: 50, totalSeats: 100, date: "March 2023" },
    { city: "Visakhapatnam", winner: "Party S", seats: 65, totalSeats: 120, date: "February 2023" },
    { city: "Patna", winner: "Party T", seats: 60, totalSeats: 110, date: "January 2023" },
  ];

  const [search, setSearch] = useState("");

  const filteredResults = cityResults.filter((result) =>
    result.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-50 to-gray-100 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center text-indigo-800 mb-8">
        🏛️ Recent City Council Election Results - 2024
      </h1>

      <div className="max-w-md mx-auto mb-6">
        <input
          type="text"
          placeholder="🔍 Search by City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResults.length > 0 ? (
          filteredResults.map((result, index) => {
            const seatPercent = (result.seats / result.totalSeats) * 100;
            return (
              <div
                key={index}
                className="bg-white shadow-xl rounded-xl p-6 border hover:scale-105 hover:shadow-2xl transition-transform duration-300"
              >
                <h2 className="text-2xl font-bold text-indigo-700">{result.city}</h2>
                <p className="mt-2 text-gray-700">
                  <span className="font-bold text-green-600">Winner:</span>{" "}
                  <span className="px-2 py-1 bg-green-100 rounded-md">{result.winner}</span>
                </p>
                <p className="mt-2 text-gray-700">
                  <span className="font-bold text-blue-600">Seats Won:</span> {result.seats} / {result.totalSeats}
                </p>
                <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
                  <div className="bg-indigo-600 h-3 rounded-full" style={{ width: `${seatPercent}%` }}></div>
                </div>
                <p className="mt-2 text-gray-500 text-sm">🗓️ Election Date: {result.date}</p>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500 col-span-3">
            ❌ No results found for "{search}"
          </p>
        )}
      </div>
    </div>
  );
};

export default CompleteCitycouncil;
