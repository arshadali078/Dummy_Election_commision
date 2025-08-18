import React from "react";
import Card from "./Card";

const ElectionDashboard = () => {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Voter Information */}
      <Card title="Voter Information" hover>
        <p className="text-gray-700">
          Check your voter ID, constituency, and polling booth details.
        </p>
      </Card>

      {/* Upcoming Elections */}
      <Card title="Upcoming Elections" hover>
        <ul className="list-disc pl-5 text-gray-700">
          <li>Lok Sabha Election - May 2025</li>
          <li>State Assembly - Oct 2025</li>
        </ul>
      </Card>

      {/* Live Results */}
      <Card title="Live Results" hover>
        <p className="text-green-600 font-semibold">Counting in Progress...</p>
        <p>Bangalore Central: Candidate A leading</p>
        <p>Delhi South: Candidate B leading</p>
      </Card>

      {/* NEW FEATURE: Election News */}
      <Card title="Election News" hover>
        <ul className="list-disc pl-5 text-gray-700">
          <li>New reforms announced for fair voting</li>
          <li>ECI launches new voter awareness campaign</li>
        </ul>
      </Card>

      {/* NEW FEATURE: Voter Turnout */}
      <Card title="Voter Turnout" hover>
        <p className="text-blue-600 font-semibold">Current Turnout: 62%</p>
        <p className="text-gray-700">Last updated: 2:15 PM</p>
      </Card>

      {/* NEW FEATURE: Candidate Profiles */}
      <Card title="Candidate Profiles" hover>
        <p className="text-gray-700">Explore candidates contesting in your area.</p>
        <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600">
          View Profiles
        </button>
      </Card>
    </div>
  );
};

export default ElectionDashboard;
