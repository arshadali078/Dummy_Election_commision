import React from "react";

const CitycouncilElection = () => {
  const isRegistrationOpen = false; // Logic -> Registration is closed

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          🏛 City Council Election 2025
        </h1>

        <p className="text-gray-600 mb-6">
          Participate in shaping your city’s future. 
        </p>

        {isRegistrationOpen ? (
          <div>
            <p className="text-green-600 font-semibold mb-4">
              ✅ Registration is Open!
            </p>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
              Register Now
            </button>
          </div>
        ) : (
          <div className="bg-red-100 border border-red-300 text-red-600 font-semibold px-4 py-3 rounded-lg">
            ❌ Registration Closed  
          </div>
        )}

        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">📢 Next Steps</h2>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>• Voting starts: <span className="font-semibold">15th Oct 2025</span></li>
            <li>• Results declared: <span className="font-semibold">20th Oct 2025</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CitycouncilElection;
