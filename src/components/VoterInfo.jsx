import React, { useState } from "react";

export default function VoterInfo() {
const [registeredVoters] = useState([
  { name: "Arshad Ali", voterId: "V001", uniqueId: "VOTER-1001" },
  { name: "Ravi Kumar", voterId: "V002", uniqueId: "VOTER-1002" },
  { name: "Sahil Kumar", voterId: "V003", uniqueId: "VOTER-1003" },
  { name: "Priya Singh", voterId: "V004", uniqueId: "VOTER-1004" },
  { name: "Anjali Sharma", voterId: "V005", uniqueId: "VOTER-1005" },
  { name: "Rahul Verma", voterId: "V006", uniqueId: "VOTER-1006" },
  { name: "Neha Gupta", voterId: "V007", uniqueId: "VOTER-1007" },
  { name: "Amit Joshi", voterId: "V008", uniqueId: "VOTER-1008" },
  { name: "Sneha Reddy", voterId: "V009", uniqueId: "VOTER-1009" },
  { name: "Vikram Patel", voterId: "V010", uniqueId: "VOTER-1010" },
  { name: "Karan Mehta", voterId: "V011", uniqueId: "VOTER-1011" },
  { name: "Pooja Nair", voterId: "V012", uniqueId: "VOTER-1012" },
  { name: "Manish Kumar", voterId: "V013", uniqueId: "VOTER-1013" },
  { name: "Ritika Das", voterId: "V014", uniqueId: "VOTER-1014" },
  { name: "Suresh Rao", voterId: "V015", uniqueId: "VOTER-1015" },
  { name: "Tanya Kapoor", voterId: "V016", uniqueId: "VOTER-1016" },
  { name: "Aditya Singh", voterId: "V017", uniqueId: "VOTER-1017" },
  { name: "Meera Iyer", voterId: "V018", uniqueId: "VOTER-1018" },
  { name: "Rohan Das", voterId: "V019", uniqueId: "VOTER-1019" },
  { name: "Shreya Choudhary", voterId: "V020", uniqueId: "VOTER-1020" },
]);


  const [checkVoterId, setCheckVoterId] = useState("");
  const [checkResult, setCheckResult] = useState(null);

  const handleCheckVoter = () => {
    if (!checkVoterId) return; // If input empty, do nothing
    const voter = registeredVoters.find((v) => v.voterId === checkVoterId.trim());
    if (voter) {
      setCheckResult({ valid: true, ...voter });
    } else {
      setCheckResult({ valid: false });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold text-center">Voter Check</h2>

      <div className="bg-white p-6 rounded shadow">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Voter ID"
            value={checkVoterId}
            onChange={(e) => setCheckVoterId(e.target.value)}
            className="flex-1 border border-gray-300 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            onClick={handleCheckVoter}
            className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700 transition"
          >
            Check
          </button>
        </div>

        {checkResult && (
          <div className="mt-4 p-3 border rounded bg-gray-50 text-center">
            {checkResult.valid ? (
              <div>
                <p className="text-green-600 font-semibold">✅ Voter is valid</p>
                <p>Name: {checkResult.name}</p>
                <p>Voter ID: {checkResult.voterId}</p>
                <p>Unique ID: {checkResult.uniqueId}</p>
              </div>
            ) : (
              <p className="text-red-600 font-semibold">❌ Voter is not registered</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
