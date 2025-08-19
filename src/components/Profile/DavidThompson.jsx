// src/pages/DavidThompson.jsx
import React from 'react';
import { Trophy, MapPin, Users, ExternalLink } from 'lucide-react';

const DavidThompson = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-6 text-white text-center">
          <img
            src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="David Thompson"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white"
          />
          <h1 className="text-3xl font-bold">David Thompson</h1>
          <p className="text-lg opacity-90">Democratic • City Council Candidate</p>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-6">
          {/* Biography */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Biography</h2>
            <p className="text-gray-700 leading-relaxed">
              David Thompson has been actively involved in community development and urban planning for over a decade. He is dedicated to improving public infrastructure, ensuring equitable access to resources, and promoting local business growth. David values transparency, accountability, and citizen engagement in government.
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Trophy className="text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Awards</p>
                <p className="font-semibold text-gray-800">5</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Years in Service</p>
                <p className="font-semibold text-gray-800">10</p>
              </div>
            </div>
          </section>

          {/* Platform */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Key Platform Issues</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Infrastructure & Public Transit</li>
              <li>Environmental Sustainability</li>
              <li>Local Business Development</li>
              <li>Community Engagement & Transparency</li>
            </ul>
          </section>

          {/* Learn More */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Learn More</h2>
            <a
              href="https://example.com/david-thompson"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center space-x-1"
            >
              <span>Official Profile</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </section>

          {/* Back Link */}
          <section className="text-center">
            <a
              href="/candidates"
              className="text-blue-500 hover:underline font-medium"
            >
              ← Back to Candidates
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DavidThompson;
