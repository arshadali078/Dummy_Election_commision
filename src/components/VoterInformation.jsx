import React, { useState } from "react";

// Admin adds voters
const Voterinformation = ({ onAddVoter }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [constituency, setConstituency] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !constituency) return;

    // Generate Unique EPIC ID
    const epicId = "EPIC" + Math.floor(Math.random() * 1000000);

    // Send voter info to parent
    onAddVoter({ name, age, constituency, epicId, hasVoted: false });

    // Reset
    setName("");
    setAge("");
    setConstituency("");
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-bold mb-4">Admin - Add New Voter</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <input
          type="text"
          placeholder="Enter Constituency"
          value={constituency}
          onChange={(e) => setConstituency(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Voter
        </button>
      </form>
    </div>
  );
};

// Voter casts vote using EPIC ID
const VotePanel = ({ voters, onVote }) => {
  const [epicId, setEpicId] = useState("");
  const [candidate, setCandidate] = useState("");

  const handleVote = () => {
    const voter = voters.find((v) => v.epicId === epicId);
    if (!voter) {
      alert("Invalid EPIC ID!");
      return;
    }
    if (voter.hasVoted) {
      alert("You have already voted!");
      return;
    }
    if (!candidate) {
      alert("Please select a candidate.");
      return;
    }

    onVote(epicId, candidate);
    setEpicId("");
    setCandidate("");
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg mt-6">
      <h2 className="text-xl font-bold mb-4">Voter - Cast Your Vote</h2>
      <input
        type="text"
        placeholder="Enter EPIC ID"
        value={epicId}
        onChange={(e) => setEpicId(e.target.value)}
        className="border p-2 w-full rounded mb-3"
      />
      <select
        value={candidate}
        onChange={(e) => setCandidate(e.target.value)}
        className="border p-2 w-full rounded mb-3"
      >
        <option value="">Select Candidate</option>
        <option value="Candidate A">Candidate A</option>
        <option value="Candidate B">Candidate B</option>
        <option value="Candidate C">Candidate C</option>
      </select>
      <button onClick={handleVote} className="bg-green-600 text-white px-4 py-2 rounded">
        Vote
      </button>
    </div>
  );
};

// Main App
const ElectionApp = () => {
  const [voters, setVoters] = useState([]);
  const [votes, setVotes] = useState({});

  const addVoter = (voter) => {
    setVoters([...voters, voter]);
  };

  const castVote = (epicId, candidate) => {
    setVoters(
      voters.map((v) =>
        v.epicId === epicId ? { ...v, hasVoted: true } : v
      )
    );
    setVotes((prevVotes) => ({
      ...prevVotes,
      [candidate]: (prevVotes[candidate] || 0) + 1,
    }));
    alert("Vote Cast Successfully!");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Election Commission System</h1>
      <VoterRegistration onAddVoter={addVoter} />
      <VotePanel voters={voters} onVote={castVote} />

      <div className="mt-6 p-4 bg-white shadow-lg rounded-lg">
        <h2 className="text-xl font-bold mb-4">Live Vote Count</h2>
        {Object.keys(votes).length === 0 ? (
          <p>No votes yet.</p>
        ) : (
          <ul className="list-disc pl-5">
            {Object.entries(votes).map(([candidate, count]) => (
              <li key={candidate}>
                {candidate}: {count} votes
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default  Voterinformation;
