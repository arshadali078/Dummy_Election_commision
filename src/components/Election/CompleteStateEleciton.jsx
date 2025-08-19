import React, { useState } from "react";

const CompleteStateElection = () => {
  // Dummy login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Example 2024 recent election results
  const electionResults = [
    { state: "Andhra Pradesh", party: "YSR Congress Party" },
    { state: "Arunachal Pradesh", party: "Bharatiya Janata Party (BJP)" },
    { state: "Odisha", party: "Biju Janata Dal (BJD)" },
    { state: "Sikkim", party: "Sikkim Krantikari Morcha (SKM)" },
    { state: "Haryana", party: "Bharatiya Janata Party (BJP)" },
    { state: "Maharashtra", party: "Shiv Sena + BJP Alliance" },
    { state: "Jharkhand", party: "Jharkhand Mukti Morcha (JMM)" },
  ];

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const filteredResults = electionResults.filter((result) =>
    result.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
      <h1 className="text-4xl font-extrabold text-center text-blue-800 mb-8 drop-shadow-lg">
        🗳️ Recent State Election Results 2024
      </h1>

      {!isLoggedIn ? (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto">
          <p className="text-lg text-gray-600 mb-6 text-center">
            Please login to view election results
          </p>
          <button
            onClick={handleLogin}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            Login
          </button>
        </div>
      ) : (
        <>
          {/* Search Feature */}
          <div className="flex justify-center mb-6">
            <input
              type="text"
              placeholder="Search by state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full max-w-md px-4 py-2 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
          </div>

          {/* Election Result Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredResults.length > 0 ? (
              filteredResults.map((result, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-blue-200 hover:shadow-2xl transform hover:scale-105 transition duration-300"
                >
                  <h2 className="text-xl font-bold text-blue-700 mb-2">
                    {result.state}
                  </h2>
                  <p className="text-gray-700">
                    🏆 Winning Party:{" "}
                    <span className="font-semibold text-green-600">
                      {result.party}
                    </span>
                  </p>
                  <button className="mt-4 w-full bg-blue-700 text-white font-semibold py-2 rounded-xl hover:bg-blue-800 transition">
                    View Details
                  </button>
                </div>
              ))
            ) : (
              <p className="text-center col-span-full text-gray-500 mt-4">
                No results found.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CompleteStateElection;
