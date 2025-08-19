// src/pages/Results.jsx
import React from 'react';
import { TrendingUp, Users, MapPin, Calendar, Award } from 'lucide-react';
import Card from '../components/Card';
import clsx from 'clsx';

const Results = () => {
  const recentResults = [
    {
      election: "Senate Elections 2024",
      date: "November 5, 2024",
      status: "Final Results",
      turnout: "68.2%",
      results: [
        { candidate: "Jennifer Martinez", party: "Democratic", votes: "1,245,678", percentage: "52.3%" },
        { candidate: "David Thompson", party: "Republican", votes: "1,098,432", percentage: "46.1%" },
        { candidate: "Others", party: "Independent", votes: "38,124", percentage: "1.6%" }
      ]
    },
    {
      election: "Municipal Elections 2024", 
      date: "March 15, 2024",
      status: "Final Results",
      turnout: "45.7%",
      results: [
        { candidate: "Robert Kim", party: "Independent", votes: "89,456", percentage: "48.2%" },
        { candidate: "Lisa Wang", party: "Democratic", votes: "78,234", percentage: "42.1%" },
        { candidate: "Mark Johnson", party: "Republican", votes: "18,123", percentage: "9.7%" }
      ]
    }
  ];

  const liveResults = {
    election: "Special Election - District 7",
    date: "January 20, 2025",
    status: "Preliminary Results",
    turnout: "34.5%",
    reportingPrecincts: "67 of 89",
    results: [
      { candidate: "Maria Rodriguez", party: "Democratic", votes: "15,678", percentage: "41.2%" },
      { candidate: "James Wilson", party: "Republican", votes: "14,892", percentage: "39.1%" }, 
      { candidate: "Anna Taylor", party: "Green", votes: "7,512", percentage: "19.7%" }
    ]
  };

  const partyColors = {
    Democratic: "bg-blue-500",
    Republican: "bg-red-500",
    Independent: "bg-gray-500",
    Green: "bg-green-500",
    Others: "bg-purple-500"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Election Results</h1>
          <p className="text-xl text-blue-100">View current and historical election results</p>
        </div>
      </div>

      {/* Live Results */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
            <h2 className="text-3xl font-bold text-gray-900">Live Results</h2>
          </div>
          <Card>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{liveResults.election}</h3>
                  <div className="flex items-center space-x-4 text-gray-600 mt-2">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {liveResults.date}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      Turnout: {liveResults.turnout}
                    </div>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
                      {liveResults.status}
                    </span>
                    <span className="text-sm text-gray-600">{liveResults.reportingPrecincts} precincts reporting</span>
                  </div>
                </div>
              </div>

              {/* Live Result Bars */}
              <div className="space-y-4">
                {liveResults.results.map((result, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-lg transition transform hover:scale-105 duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-lg">{result.candidate}</h4>
                        <p className="text-sm text-gray-600">{result.party} Party</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{result.percentage}</div>
                        <div className="text-sm text-gray-600">{result.votes} votes</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={clsx("h-3 rounded-full transition-all duration-1000", partyColors[result.party])}
                        style={{ width: result.percentage }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center text-sm text-gray-600">
                Results update every 5 minutes. Last updated: 8:45 PM EST
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Results */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Election Results</h2>
          <div className="space-y-8">
            {recentResults.map((election, electionIndex) => (
              <Card key={electionIndex}>
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{election.election}</h3>
                      <div className="flex items-center space-x-4 text-gray-600 mt-2">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {election.date}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          Turnout: {election.turnout}
                        </div>
                      </div>
                    </div>
                    <span className="mt-4 md:mt-0 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {election.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {election.results.map((result, resultIndex) => (
                      <div
                        key={resultIndex}
                        className="border rounded-lg p-4 text-center hover:shadow-lg transition transform hover:scale-105 duration-200"
                      >
                        {resultIndex === 0 && <Award className="h-6 w-6 text-yellow-500 mx-auto mb-2" />}
                        <h4 className="font-semibold text-lg">{result.candidate}</h4>
                        <p className="text-sm text-gray-600 mb-2">{result.party}</p>
                        <div className="text-2xl font-bold text-gray-900">{result.percentage}</div>
                        <div className="text-sm text-gray-600">{result.votes} votes</div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div
                            className={clsx("h-2 rounded-full", partyColors[result.party])}
                            style={{ width: result.percentage }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Historical Data */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Historical Turnout</h2>
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              { year: "2024", type: "Presidential", turnout: "68.2%" },
              { year: "2023", type: "State Elections", turnout: "52.1%" },
              { year: "2022", type: "Midterm", turnout: "55.7%" },
              { year: "2021", type: "Local Elections", turnout: "42.3%" }
            ].map((data, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg shadow">
                <div className="text-3xl font-bold text-blue-600 mb-2">{data.turnout}</div>
                <div className="font-semibold text-gray-900">{data.year}</div>
                <div className="text-sm text-gray-600">{data.type}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Election Statistics */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Election Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition transform hover:scale-105 duration-200">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">2.4M</div>
              <div className="text-gray-600">Total Votes Cast</div>
              <div className="text-sm text-gray-500 mt-1">2024 Elections</div>
            </Card>
            <Card className="text-center hover:shadow-lg transition transform hover:scale-105 duration-200">
              <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">89</div>
              <div className="text-gray-600">Polling Stations</div>
              <div className="text-sm text-gray-500 mt-1">Across all districts</div>
            </Card>
            <Card className="text-center hover:shadow-lg transition transform hover:scale-105 duration-200">
              <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">15</div>
              <div className="text-gray-600">Electoral Districts</div>
              <div className="text-sm text-gray-500 mt-1">State coverage</div>
            </Card>
            <Card className="text-center hover:shadow-lg transition transform hover:scale-105 duration-200">
              <Award className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">127</div>
              <div className="text-gray-600">Total Candidates</div>
              <div className="text-sm text-gray-500 mt-1">All elections</div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
