import React, { useState } from "react";

const VotingMachine = () => {
  // ✅ 30 Registered Voters
  const [registeredVoters] = useState([
    { name: "Arshad Ali", voterId: "VOTER-1001" },
    { name: "Ravi Kumar", voterId: "VOTER-1002" },
    { name: "Sahil Kumar", voterId: "VOTER-1003" },
    { name: "Anjali Sharma", voterId: "VOTER-1004" },
    { name: "Amit Verma", voterId: "VOTER-1005" },
    { name: "Priya Singh", voterId: "VOTER-1006" },
    { name: "Rahul Mehta", voterId: "VOTER-1007" },
    { name: "Simran Kaur", voterId: "VOTER-1008" },
    { name: "Deepak Yadav", voterId: "VOTER-1009" },
    { name: "Neha Gupta", voterId: "VOTER-1010" },
    { name: "Vikram Singh", voterId: "VOTER-1011" },
    { name: "Kiran Patel", voterId: "VOTER-1012" },
    { name: "Aakash Sharma", voterId: "VOTER-1013" },
    { name: "Swati Mishra", voterId: "VOTER-1014" },
    { name: "Manoj Kumar", voterId: "VOTER-1015" },
    { name: "Sunita Rani", voterId: "VOTER-1016" },
    { name: "Anil Kapoor", voterId: "VOTER-1017" },
    { name: "Rekha Joshi", voterId: "VOTER-1018" },
    { name: "Mohit Sinha", voterId: "VOTER-1019" },
    { name: "Rohit Sharma", voterId: "VOTER-1020" },
    { name: "Kavita Sharma", voterId: "VOTER-1021" },
    { name: "Ajay Yadav", voterId: "VOTER-1022" },
    { name: "Pooja Rani", voterId: "VOTER-1023" },
    { name: "Harsh Kumar", voterId: "VOTER-1024" },
    { name: "Divya Gupta", voterId: "VOTER-1025" },
    { name: "Santosh Kumar", voterId: "VOTER-1026" },
    { name: "Alok Verma", voterId: "VOTER-1027" },
    { name: "Sneha Singh", voterId: "VOTER-1028" },
    { name: "Pradeep Kumar", voterId: "VOTER-1029" },
    { name: "Shreya Jain", voterId: "VOTER-1030" },
  ]);

  // ✅ 4 Political Parties
  const [candidates, setCandidates] = useState([
    { id: "CAND-1", name: "Party A", votes: 0 },
    { id: "CAND-2", name: "Party B", votes: 0 },
    { id: "CAND-3", name: "Party C", votes: 0 },
    { id: "CAND-4", name: "Party D", votes: 0 },
  ]);

  const [selectedVoter, setSelectedVoter] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const [message, setMessage] = useState("");
  const [votedVoters, setVotedVoters] = useState([]);
  const [polling, setPolling] = useState(false);

  // ✅ Total Votes
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  // ✅ Percentage Calculation
  const getPercentage = (votes) => {
    if (totalVotes === 0) return 0;
    return ((votes / totalVotes) * 100).toFixed(1);
  };

  // ✅ Handle Voting
  const handleVote = () => {
    if (!selectedVoter) {
      setMessage("❌ Please select your Voter ID.");
      return;
    }
    if (!selectedCandidate) {
      setMessage("❌ Please select a party.");
      return;
    }
    if (votedVoters.includes(selectedVoter)) {
      setMessage("⚠️ This voter has already voted!");
      return;
    }

    setPolling(true);
    setMessage("");

    setTimeout(() => {
      setCandidates((prev) =>
        prev.map((c) =>
          c.id === selectedCandidate ? { ...c, votes: c.votes + 1 } : c
        )
      );
      setVotedVoters((prev) => [...prev, selectedVoter]);
      setPolling(false);
      setMessage("✅ Your vote has been recorded!");
      setSelectedCandidate("");
      setSelectedVoter("");
    }, 1500);
  };

  // ✅ Reset Voting
  const handleReset = () => {
    setCandidates((prev) => prev.map((c) => ({ ...c, votes: 0 })));
    setVotedVoters([]);
    setMessage("🔄 All voting has been reset.");
  };

  // ✅ Find Winner / Leading
  const getResult = () => {
    if (totalVotes < 10) {
      let maxVotes = Math.max(...candidates.map((c) => c.votes));
      if (maxVotes === 0) return "No votes yet.";
      let leader = candidates.find((c) => c.votes === maxVotes);
      return `Leading Candidate: ${leader.name}`;
    } else {
      let maxVotes = Math.max(...candidates.map((c) => c.votes));
      const winners = candidates.filter((c) => c.votes === maxVotes);
      return winners.length > 1
        ? `Tie between: ${winners.map((w) => w.name).join(", ")}`
        : `🏆 Winner: ${winners[0].name}`;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h2 className="text-3xl font-bold mb-6">
        🗳 Election Commission of India — Voting Machine
      </h2>

      {/* ✅ Polling Booth Modal */}
      {polling && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center animate-pulse">
            <h3 className="text-xl font-semibold mb-4">🟢 Voting in progress...</h3>
            <p>Voter ID: {selectedVoter}</p>
            <p>
              Candidate:{" "}
              {candidates.find((c) => c.id === selectedCandidate)?.name}
            </p>
            <p className="mt-3 text-blue-600 font-bold">
              Please wait, your vote is being recorded...
            </p>
          </div>
        </div>
      )}

      {/* Voting Panel */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-lg">
        <h3 className="text-lg font-semibold mb-2">Select Voter</h3>
        <select
          value={selectedVoter}
          onChange={(e) => setSelectedVoter(e.target.value)}
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">-- Select Voter ID --</option>
          {registeredVoters.map((voter) => (
            <option key={voter.voterId} value={voter.voterId}>
              {voter.name} ({voter.voterId})
            </option>
          ))}
        </select>

        <h3 className="text-xl font-semibold mb-2">Select Party</h3>
        <ul className="space-y-3 mb-4">
          {candidates.map((candidate) => (
            <li
              key={candidate.id}
              onClick={() => setSelectedCandidate(candidate.id)}
              className={`cursor-pointer p-3 rounded-lg border transition ${
                selectedCandidate === candidate.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {candidate.name}
            </li>
          ))}
        </ul>

        <button
          onClick={handleVote}
          disabled={polling}
          className="w-full py-2 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold disabled:opacity-50"
        >
          Cast Vote
        </button>

        <button
          onClick={handleReset}
          disabled={polling}
          className="mt-3 w-full py-2 px-4 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold disabled:opacity-50"
        >
          Reset Voting
        </button>

        {message && <p className="mt-4 text-center font-medium">{message}</p>}
      </div>

      {/* Results */}
      <div className="bg-green-100 p-6 rounded-2xl shadow-md text-center w-full max-w-lg mt-6">
        <h3 className="text-xl font-semibold mb-2">📊 Voting Results</h3>
        <ul className="space-y-4">
          {candidates.map((c) => (
            <li key={c.id} className="font-medium text-left">
              <div className="flex justify-between">
                <span>{c.name}</span>
                <span>{getPercentage(c.votes)}% ({c.votes} votes)</span>
              </div>
              {/* ✅ Progress bar */}
              <div className="w-full bg-gray-200 h-4 rounded-lg overflow-hidden mt-1">
                <div
                  className="bg-blue-500 h-4"
                  style={{ width: `${getPercentage(c.votes)}%` }}
                ></div>
              </div>
            </li>
          ))}
        </ul>
        <h4 className="mt-4 text-lg font-bold">{getResult()}</h4>
      </div>
    </div>
  );
};

export default VotingMachine;
