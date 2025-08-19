import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import Card from "../components/Card";

const Elections = () => {
  const upcomingElections = [
    {
      title: "Presidential Election 2025",
      date: "November 8, 2025",
      time: "7:00 AM - 7:00 PM",
      location: "Nationwide",
      candidates: 8,
      status: "Registration Open",
      link: "/elections/presidential-2025",
    },
    {
      title: "State Governor Elections",
      date: "September 15, 2025",
      time: "8:00 AM - 6:00 PM",
      location: "State of California",
      candidates: 12,
      status: "Upcoming",
      link: "/elections/state-election-2025",
    },
    {
      title: "City Council Elections",
      date: "June 12, 2025",
      time: "7:00 AM - 7:00 PM",
      location: "Various Cities",
      candidates: 45,
      status: "Registration Closed",
      link: "/elections/city-council-2025",
    },
  ];

  const recentElections = [
    {
      title: "State Elections 2024",
      date: "November 5, 2024",
      location: "Nationwide",
      turnout: "68.2%",
      status: "Completed",
      link: "/results/senate-2024",
    },
    {
      title: "City Council Elections 2024",
      date: "March 15, 2024",
      location: "Various Cities",
      turnout: "45.7%",
      status: "Completed",
      link: "/results/municipal-2024",
    },
  ];

  const electionProcess = [
    {
      step: "1",
      title: "Registration",
      desc: "Register to vote and verify your eligibility",
      link: "/registration",
    },
    {
      step: "2",
      title: "Information",
      desc: "Review candidates and ballot measures",
      link: "/information",
    },
    {
      step: "3",
      title: "Voting",
      desc: "Cast your ballot at polling station or by mail",
      link: "/voting-machine",
    },
    {
      step: "4",
      title: "Results",
      desc: "Election results are counted and published",
      link: "/results",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Elections Information
          </h1>
          <p className="text-xl text-blue-100">
            Stay informed about upcoming and past elections
          </p>
        </div>
      </div>

      {/* Upcoming Elections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Upcoming Elections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingElections.map((election, index) => (
            <Card key={index} hover className="h-full">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {election.title}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      election.status === "Registration Open"
                        ? "bg-green-100 text-green-800"
                        : election.status === "Upcoming"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {election.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{election.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{election.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{election.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{election.candidates} candidates</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <Link
                    to={election.link}
                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-md transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Elections */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Recent Elections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentElections.map((election, index) => (
              <Card key={index} hover>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {election.title}
                    </h3>
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      {election.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{election.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{election.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      <span>Voter Turnout: {election.turnout}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <Link
                      to={election.link}
                      className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-800 text-center py-2 px-4 rounded-md transition-colors"
                    >
                      View Results
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Election Process */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Election Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {electionProcess.map((process, index) => (
            <Link key={index} to={process.link}>
              <Card className="text-center cursor-pointer hover:shadow-lg transition duration-200 p-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {process.title}
                </h3>
                <p className="text-gray-600">{process.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Elections;
