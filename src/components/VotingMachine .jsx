import React, { useState } from "react";

const VotingMachine = () => {
  // ✅ Registered voters (same names allowed, but unique IDs)
  const [registeredVoters] = useState([
    { name: "Arshad Ali", voterId: "VOTER-1001" },
    { name: "Ravi Kumar", voterId: "VOTER-1002" },
    { name: "Sahil Kumar", voterId: "VOTER-1003" },
    { name: "Ravi Kumar", voterId: "VOTER-1004" },
    { name: "Arshad Ali", voterId: "VOTER-1005" },
    { name: "Anjali Sharma", voterId: "VOTER-1006" },
    { name: "Amit Verma", voterId: "VOTER-1007" },
    { name: "Priya Singh", voterId: "VOTER-1008" },
    { name: "Rahul Mehta", voterId: "VOTER-1009" },
    { name: "Simran Kaur", voterId: "VOTER-1010" },
    { name: "Ravi Kumar", voterId: "VOTER-1011" },
    { name: "Sahil Kumar", voterId: "VOTER-1012" },
    { name: "Arshad Ali", voterId: "VOTER-1013" },
    { name: "Anjali Sharma", voterId: "VOTER-1014" },
    { name: "Rahul Mehta", voterId: "VOTER-1015" },
    { name: "Amit Verma", voterId: "VOTER-1016" },
    { name: "Priya Singh", voterId: "VOTER-1017" },
    { name: "Simran Kaur", voterId: "VOTER-1018" },
    { name: "Ravi Kumar", voterId: "VOTER-1019" },
    { name: "Arshad Ali", voterId: "VOTER-1020" },
  ]);

  const [candidates, setCandidates] = useState([
    { id: "CAND-1", name: "Candidate A", votes: 0 },
    { id: "CAND-2", name: "Candidate B", votes: 0 },
    { id: "CAND-3", name: "Candidate C", votes: 0 },
    { id: "CAND-4", name: "Candidate D", votes: 0 },
  ]);

  const [selectedVoter, setSelectedVoter] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const [message, setMessage] = useState("");
  const [votedVoters, setVotedVoters] = useState([]); // track IDs who voted

  // ✅ Vote handler
  const handleVote = () => {
    if (!selectedVoter) {
      setMessage("❌ Please select your Voter ID.");
      return;
    }

    if (!selectedCandidate) {
      setMessage("❌ Please select a candidate.");
      return;
    }

    // prevent double vote by same voter ID
    if (votedVoters.includes(selectedVoter)) {
      setMessage("⚠️ This voter has already voted!");
      return;
    }

    setCandidates((prev) =>
      prev.map((c) =>
        c.id === selectedCandidate ? { ...c, votes: c.votes + 1 } : c
      )
    );

    setVotedVoters((prev) => [...prev, selectedVoter]); // mark voter as voted
    setMessage("✅ Vote cast successfully!");
    setSelectedCandidate("");
    setSelectedVoter("");
  };

  // ✅ Reset voting
  const handleReset = () => {
    setCandidates((prev) => prev.map((c) => ({ ...c, votes: 0 })));
    setVotedVoters([]);
    setMessage("🔄 Voting has been reset!");
  };

  // ✅ Winner logic (tie check)
  const getWinner = () => {
    if (candidates.length === 0) return "No candidates available";
    let maxVotes = Math.max(...candidates.map((c) => c.votes));
    if (maxVotes === 0) return "No votes yet";

    const winners = candidates.filter((c) => c.votes === maxVotes);
    return winners.length > 1
      ? `It's a tie between: ${winners.map((w) => w.name).join(", ")}`
      : winners[0].name;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h2 className="text-3xl font-bold mb-6">🗳 Voting Machine</h2>

      {/* Voting Panel */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-lg">
        {/* Select voter from list */}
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

        {/* Candidate selection */}
        <h3 className="text-xl font-semibold mb-2">Select Candidate</h3>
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
              {candidate.name} —{" "}
              <span className="italic">{candidate.votes} votes</span>
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <button
          onClick={handleVote}
          className="w-full py-2 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
        >
          Cast Vote
        </button>

        <button
          onClick={handleReset}
          className="mt-3 w-full py-2 px-4 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold"
        >
          Reset Voting
        </button>

        {/* Message */}
        {message && (
          <p className="mt-4 text-center font-medium">{message}</p>
        )}
      </div>

      {/* Results */}
      <div className="bg-green-100 p-6 rounded-2xl shadow-md text-center w-full max-w-lg mt-6">
        <h3 className="text-xl font-semibold mb-2">📊 Voting Results</h3>
        <ul className="space-y-2">
          {candidates.map((c) => (
            <li key={c.id} className="font-medium">
              {c.name} → {c.votes} votes
            </li>
          ))}
        </ul>

        {/* Winner */}
        <h4 className="mt-4 text-lg font-bold">🏆 Winner: {getWinner()}</h4>
      </div>
    </div>
  );
};

export default VotingMachine;
