// src/pages/MichealRoberts.jsx
import React from 'react';
import { Trophy, MapPin, Users, ExternalLink } from 'lucide-react';

const MichealRoberts = () => {
  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-6 text-white text-center">
          <img
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Micheal Roberts"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white"
          />
          <h1 className="text-3xl font-bold">Micheal Roberts</h1>
          <p className="text-lg opacity-90">Independent • Mayor Candidate</p>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-6">
          {/* Bio */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Biography</h2>
            <p className="text-gray-700 leading-relaxed">
              Micheal Roberts is a civic leader and entrepreneur with over a decade of experience in urban development and community engagement. He is passionate about creating sustainable cities, improving education, and fostering economic growth. Known for his approachable leadership, Micheal aims to bring innovative solutions to local governance.
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Trophy className="text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Endorsements</p>
                <p className="font-semibold text-gray-800">8</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Years in Public Service</p>
                <p className="font-semibold text-gray-800">12</p>
              </div>
            </div>
          </section>

          {/* Platform */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Key Platform Issues</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Urban Development & Sustainability</li>
              <li>Education Reform</li>
              <li>Local Business Growth</li>
              <li>Healthcare Access</li>
            </ul>
          </section>

          {/* Contact or Source */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Learn More</h2>
            <a
              href="https://example.com/micheal-roberts"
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

export default MichealRoberts;
