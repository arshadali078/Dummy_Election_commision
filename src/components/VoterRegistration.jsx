// ElectionDashboard.js
import React, { useState, useEffect } from "react";
import { FaUsers, FaVoteYea, FaChartLine, FaRegNewspaper } from "react-icons/fa";
import Card from "./Card";

const ElectionDashboard = () => {
  const [voterCount, setVoterCount] = useState(5000);
  const [liveTurnout, setLiveTurnout] = useState(62);
  const [candidateVotes, setCandidateVotes] = useState({
    "Candidate A": 1200,
    "Candidate B": 950,
    "Candidate C": 700,
  });

  const nextElection = new Date("2025-05-10");
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = nextElection - now;
      setDaysLeft(Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0));
    }, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  const recentWinners = [
    { state: "Bihar", party: "Janata Dal (United)" },
    { state: "Maharashtra", party: "Shiv Sena + BJP Alliance" },
    { state: "West Bengal", party: "Trinamool Congress" },
  ];

  return (
    <div className="p-4 bg-gradient-to-r from-gray-50 via-blue-50 to-indigo-50 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-indigo-700 mb-8 drop-shadow-md">
        🗳️ Election Dashboard 2024
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Voter Information */}
        <Card title="Voter Information" hover>
          <div className="flex items-center space-x-2 mb-1">
            <FaUsers className="text-indigo-500 text-xl" />
            <p className="text-gray-700 font-semibold text-sm">
              Total Voters: <span className="text-indigo-600">{voterCount}</span>
            </p>
          </div>
          <p className="text-gray-600 text-xs mb-2">Check voter ID & polling booth info.</p>
          <button
            onClick={() => setVoterCount(voterCount + 100)}
            className="w-full bg-indigo-500 text-white py-1.5 text-sm rounded-md shadow hover:bg-indigo-600 transition transform hover:-translate-y-0.5"
          >
            Add Voters
          </button>
        </Card>

        {/* Upcoming Elections */}
        <Card title="Upcoming Elections" hover>
          <div className="flex items-center space-x-2 mb-1">
            <FaVoteYea className="text-green-500 text-xl" />
            <p className="text-gray-700 font-semibold text-sm">
              Next Election: <span className="text-green-600">{daysLeft} days</span>
            </p>
          </div>
          <ul className="list-disc pl-4 text-gray-600 text-xs space-y-0.5">
            <li>Lok Sabha - May 2025</li>
            <li>State Assembly - Oct 2025</li>
          </ul>
        </Card>

        {/* Live Results */}
        <Card title="Live Results" hover>
          <div className="flex items-center space-x-2 mb-1">
            <FaChartLine className="text-green-500 text-xl" />
            <p className="font-semibold text-green-600 text-sm">Counting...</p>
          </div>
          {Object.entries(candidateVotes).map(([name, votes]) => (
            <div key={name} className="mb-2">
              <p className="font-medium text-gray-800 text-xs mb-1">{name}: {votes} votes</p>
              <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${(votes / 2000) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </Card>

        {/* Election News */}
        <Card title="Election News" hover>
          <div className="flex items-center space-x-2 mb-1">
            <FaRegNewspaper className="text-yellow-500 text-xl" />
            <p className="font-semibold text-gray-700 text-sm">Latest Updates</p>
          </div>
          <ul className="list-disc pl-4 text-gray-600 text-xs space-y-0.5">
            <li>New reforms announced for fair voting</li>
            <li>ECI launches new voter awareness campaign</li>
          </ul>
        </Card>

        {/* Voter Turnout */}
        <Card title="Voter Turnout" hover>
          <p className="text-blue-600 font-bold text-sm mb-1">Current Turnout: {liveTurnout}%</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2 shadow-inner">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${liveTurnout}%` }}
            ></div>
          </div>
          <button
            onClick={() => setLiveTurnout(liveTurnout + 1)}
            className="w-full bg-blue-500 text-white py-1.5 text-sm rounded-md shadow hover:bg-blue-600 transition transform hover:-translate-y-0.5"
          >
            Update Turnout
          </button>
        </Card>

        {/* Candidate Profiles */}
        <Card title="Candidate Profiles" hover>
          <p className="text-gray-700 text-xs mb-2">Explore candidates in your area.</p>
          <button className="w-full bg-indigo-500 text-white py-1.5 text-sm rounded-md shadow hover:bg-indigo-600 transition transform hover:-translate-y-0.5">
            View Profiles
          </button>
        </Card>

        {/* Recent Winners */}
        <Card title="Recent Winners" hover>
          <ul className="list-disc pl-4 text-gray-700 text-xs space-y-0.5">
            {recentWinners.map((winner, index) => (
              <li key={index}>
                {winner.state}: <span className="font-bold">{winner.party}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Election Tips */}
        <Card title="Election Tips" hover>
          <ul className="list-disc pl-4 text-gray-600 text-xs space-y-0.5">
            <li>Verify your voter ID</li>
            <li>Check polling booth timings</li>
            <li>Follow safety guidelines</li>
          </ul>
        </Card>

        {/* Quick Links */}
        <Card title="Quick Links" hover>
          <div className="flex flex-col gap-2">
            <button className="w-full bg-indigo-500 text-white py-1.5 text-sm rounded-md shadow hover:bg-indigo-600 transition transform hover:-translate-y-0.5">
              Register to Vote
            </button>
            <button className="w-full bg-green-500 text-white py-1.5 text-sm rounded-md shadow hover:bg-green-600 transition transform hover:-translate-y-0.5">
              Polling Booth Info
            </button>
            <button className="w-full bg-yellow-500 text-white py-1.5 text-sm rounded-md shadow hover:bg-yellow-600 transition transform hover:-translate-y-0.5">
              Election FAQs
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ElectionDashboard;
