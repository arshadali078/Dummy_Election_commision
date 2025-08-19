import React, { useState } from "react";

const upcomingElections = [
  {
    state: "Bihar",
    year: "2025",
    date: "October 2025 (Tentative)",
    seats: "243 Assembly Seats",
    status: "Upcoming",
    parties: ["JDU", "BJP", "RJD", "INC", "Others"],
  },
  {
    state: "Jammu & Kashmir",
    year: "2025",
    date: "To be announced",
    seats: "90 Assembly Seats",
    status: "Upcoming",
    parties: ["NC", "PDP", "BJP", "INC"],
  },
  {
    state: "Maharashtra",
    year: "2024",
    date: "October 2024 (Tentative)",
    seats: "288 Assembly Seats",
    status: "Upcoming",
    parties: ["BJP", "Shiv Sena", "NCP", "INC", "Others"],
  },
];

const StateElection = () => {
  const [search, setSearch] = useState("");

  const filteredElections = upcomingElections.filter((election) =>
    election.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <h1 className="text-4xl font-extrabold text-center text-blue-800 mb-6 tracking-wide drop-shadow-sm">
        🗳️ Upcoming State Elections
      </h1>

      {/* Search Input */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search by state..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 w-80 rounded-lg border border-blue-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Election Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredElections.length === 0 ? (
          <p className="col-span-full text-center text-gray-600 font-semibold">
            No elections found.
          </p>
        ) : (
          filteredElections.map((election, idx) => (
            <div
              key={idx}
              className="bg-white shadow-xl rounded-2xl p-6 border border-blue-200 hover:scale-105 hover:shadow-2xl transition-transform duration-300"
            >
              {/* Header */}
              <h2 className="text-2xl font-bold text-blue-700 text-center border-b pb-2">
                {election.state} Assembly Election {election.year}
              </h2>

              {/* Election Details */}
              <div className="mt-4 space-y-2 text-gray-700">
                <p>
                  <span className="font-semibold text-gray-900">📅 Election Date:</span>{" "}
                  {election.date}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">🪑 Total Seats:</span>{" "}
                  {election.seats}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">📌 Status:</span>{" "}
                  <span className="text-green-600 font-semibold">{election.status}</span>
                </p>
              </div>

              {/* Major Parties */}
              <div className="mt-4 bg-blue-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">
                  🏛️ Major Parties
                </h3>
                <ul className="list-disc ml-6 text-gray-700 space-y-1">
                  {election.parties.map((party, i) => (
                    <li key={i} className="hover:text-blue-600 transition">
                      {party}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-6 flex justify-center">
                <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition">
                  View More →
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StateElection;
