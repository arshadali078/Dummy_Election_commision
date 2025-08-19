import React from "react";
import { Trophy, ExternalLink } from "lucide-react";
import Card from "../components/Card";

const ElectionCandidates = () => {
  // Presidential Candidates
  const presidentialCandidates = [
    {
      name: "Sarah Johnson",
      party: "Democratic Party",
      position: "President",
      experience: "Senator, Former Governor",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Healthcare Reform", "Climate Action", "Economic Equality"],
      endorsements: 12,
      profileLink: "/candidates/sarah-johnson"
    },
    {
      name: "Michael Roberts",
      party: "Republican Party",
      position: "President",
      experience: "Business Leader, Former Mayor",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Economic Growth", "National Security", "Traditional Values"],
      endorsements: 9,
      profileLink: "/candidates/michael-roberts"
    },
    {
      name: "Emily Chen",
      party: "Independent",
      position: "President",
      experience: "Entrepreneur, Community Activist",
      image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Tech Innovation", "Education Access", "Healthcare for All"],
      endorsements: 5,
      profileLink: "/candidates/emily-chen"
    },
  ];

  // State Senate Candidates
  const stateCandidates = [
    {
      name: "Jennifer Martinez",
      party: "Democratic Party",
      position: "State Senator",
      district: "District 15",
      experience: "City Council Member",
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Education Funding", "Infrastructure", "Social Justice"],
      profileLink: "/candidates/jennifer-martinez"
    },
    {
      name: "David Thompson",
      party: "Republican Party",
      position: "State Senator",
      district: "District 15",
      experience: "Business Owner, School Board",
      image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Lower Taxes", "Small Business", "Family Values"],
      profileLink: "/candidates/david-thompson"
    },
    {
      name: "Aisha Khan",
      party: "Green Party",
      position: "State Senator",
      district: "District 20",
      experience: "Environmental Lawyer",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Climate Policy", "Renewable Energy", "Urban Green Spaces"],
      profileLink: "/candidates/aisha-khan"
    },
  ];

  // City Council Candidates
  const cityCandidates = [
    {
      name: "Alice Brown",
      party: "Green Party",
      position: "City Council Member",
      district: "Downtown",
      experience: "Community Organizer",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Local Parks", "Public Transport", "Affordable Housing"],
      profileLink: "/candidates/alice-brown"
    },
    {
      name: "John Davis",
      party: "Independent",
      position: "City Council Member",
      district: "Uptown",
      experience: "Entrepreneur",
      image: "https://images.pexels.com/photos/3775537/pexels-photo-3775537.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Community Safety", "Small Business Support", "Education Programs"],
      profileLink: "/candidates/john-davis"
    },
    {
      name: "Maria Lopez",
      party: "Democratic Party",
      position: "City Council Member",
      district: "Midtown",
      experience: "Teacher, Community Leader",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Education Programs", "Affordable Housing", "Local Business Support"],
      profileLink: "/candidates/maria-lopez"
    },
  ];

  const renderCandidates = (candidates, showDistrict = false) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {candidates.map((candidate, idx) => (
        <Card key={idx} hover className="h-full">
          <div className="space-y-4">
            <div className="text-center">
              <img
                src={candidate.image}
                alt={candidate.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900">{candidate.name}</h3>
              <p className="text-blue-600 font-medium">{candidate.party}</p>
              <p className="text-gray-600">{candidate.experience}</p>
              {showDistrict && (
                <p className="text-gray-500 text-sm">{candidate.district}</p>
              )}
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Platform:</h4>
              <ul className="space-y-1">
                {candidate.platform.map((issue, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    {issue}
                  </li>
                ))}
              </ul>
            </div>

            {candidate.endorsements && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center">
                  <Trophy className="h-4 w-4 mr-1" /> Endorsements:
                </span>
                <span className="font-medium">{candidate.endorsements}</span>
              </div>
            )}

            <div className="pt-4 border-t border-gray-200">
              <a
                href={candidate.profileLink}
                className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center"
              >
                View Full Profile
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-900 text-white py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Election Candidates 2024</h1>
        <p className="text-xl text-blue-100">Presidential, State, and City Council Elections</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Presidential Candidates</h2>
        {renderCandidates(presidentialCandidates)}
      </div>

      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">State Senate Candidates</h2>
          {renderCandidates(stateCandidates, true)}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">City Council Candidates</h2>
        {renderCandidates(cityCandidates, true)}
      </div>
    </div>
  );
};

export default ElectionCandidates;
