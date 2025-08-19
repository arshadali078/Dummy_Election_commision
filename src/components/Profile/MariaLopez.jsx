// src/pages/MariaLopez.jsx
import React from 'react';
import { Trophy, MapPin, Users, ExternalLink } from 'lucide-react';

const MariaLopez = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-6 text-white text-center">
          <img
            src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Maria Lopez"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white"
          />
          <h1 className="text-3xl font-bold">Maria Lopez</h1>
          <p className="text-lg opacity-90">City Council Member • Democratic Party</p>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-6">
          {/* Biography */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Biography</h2>
            <p className="text-gray-700 leading-relaxed">
              Maria Lopez is a dedicated community leader with experience in urban development and education programs. She focuses on improving public safety, supporting local businesses, and fostering sustainable growth in her district.
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Trophy className="text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Awards</p>
                <p className="font-semibold text-gray-800">4</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="text-blue-600" />
              <div>
                <p className="text-gray-600 text-sm">Years of Experience</p>
                <p className="font-semibold text-gray-800">10</p>
              </div>
            </div>
          </section>

          {/* Platform */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Key Platform Issues</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Public Safety</li>
              <li>Local Business Support</li>
              <li>Education Programs</li>
              <li>Sustainable Urban Growth</li>
            </ul>
          </section>

          {/* Learn More */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-blue-700">Learn More</h2>
            <a
              href="/candidates/maria-lopez"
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

export default MariaLopez;
