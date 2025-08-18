import React from 'react';
import { MapPin, Users, Trophy, ExternalLink } from 'lucide-react';
import Card from '../components/Card';

const Candidates = () => {
  const presidentialCandidates = [
    {
      name: "Sarah Johnson",
      party: "Democratic Party",
      position: "President",
      experience: "Senator, Former Governor",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Healthcare Reform", "Climate Action", "Economic Equality"],
      endorsements: 12
    },
    {
      name: "Michael Roberts",
      party: "Republican Party", 
      position: "President",
      experience: "Business Leader, Former Mayor",
      image: "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Economic Growth", "National Security", "Traditional Values"],
      endorsements: 9
    },
    {
      name: "Alex Chen",
      party: "Independent",
      position: "President", 
      experience: "Tech Entrepreneur, Activist",
      image: "https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Technology Innovation", "Government Reform", "Education"],
      endorsements: 3
    }
  ];

  const senateCandidates = [
    {
      name: "Jennifer Martinez",
      party: "Democratic Party",
      position: "State Senator",
      district: "District 15",
      experience: "City Council Member",
      image: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Education Funding", "Infrastructure", "Social Justice"]
    },
    {
      name: "David Thompson", 
      party: "Republican Party",
      position: "State Senator", 
      district: "District 15",
      experience: "Business Owner, School Board",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
      platform: ["Lower Taxes", "Small Business", "Family Values"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet the Candidates</h1>
          <p className="text-xl text-blue-100">Learn about the candidates running for office</p>
        </div>
      </div>

      {/* Presidential Candidates */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Presidential Candidates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {presidentialCandidates.map((candidate, index) => (
            <Card key={index} hover className="h-full">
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
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Position:</span>
                    <span className="font-medium">{candidate.position}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <Trophy className="h-4 w-4 mr-1" />
                      Endorsements:
                    </span>
                    <span className="font-medium">{candidate.endorsements}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Key Platform Issues:</h4>
                  <ul className="space-y-1">
                    {candidate.platform.map((issue, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                    View Full Profile
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* State Senate Candidates */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">State Senate Candidates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {senateCandidates.map((candidate, index) => (
              <Card key={index} hover>
                <div className="flex space-x-4">
                  <img
                    src={candidate.image}
                    alt={candidate.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{candidate.name}</h3>
                      <p className="text-blue-600 font-medium">{candidate.party}</p>
                      <p className="text-gray-600">{candidate.experience}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{candidate.district}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{candidate.position}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Platform:</h4>
                      <div className="flex flex-wrap gap-1">
                        {candidate.platform.map((issue, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                          >
                            {issue}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-md transition-colors text-sm">
                      View Profile
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* How to Compare Candidates */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How to Research Candidates</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              title: "Review Platforms",
              desc: "Read each candidate's policy positions and campaign promises",
              icon: "📄"
            },
            {
              title: "Check Experience", 
              desc: "Look at their background and previous roles in government or community",
              icon: "🎓"
            },
            {
              title: "Watch Debates",
              desc: "Attend or watch candidate debates to hear their views directly",
              icon: "🎤"
            },
            {
              title: "Verify Information",
              desc: "Use reliable sources to fact-check claims and endorsements",
              icon: "✓"
            }
          ].map((tip, index) => (
            <Card key={index} className="text-center">
              <div className="text-4xl mb-3">{tip.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{tip.title}</h3>
              <p className="text-gray-600 text-sm">{tip.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Candidates;