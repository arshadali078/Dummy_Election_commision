// src/pages/JeniferMartinez.jsx
import React from 'react';
import { Trophy, MapPin, Users, ExternalLink } from 'lucide-react';

const JeniferMartinez = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-purple-600 p-6 text-white text-center">
          <img
            src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Jenifer Martinez"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white"
          />
          <h1 className="text-3xl font-bold">Jenifer Martinez</h1>
          <p className="text-lg opacity-90">Independent • City Council Candidate</p>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-6">
          {/* Biography */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-purple-700">Biography</h2>
            <p className="text-gray-700 leading-relaxed">
              Jenifer Martinez is committed to serving her community by improving education, healthcare, and local business opportunities. With over 8 years of experience in public service and advocacy, she brings a practical and inclusive approach to local governance.
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Trophy className="text-purple-600" />
              <div>
                <p className="text-gray-600 text-sm">Awards</p>
                <p className="font-semibold text-gray-800">3</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="text-purple-600" />
              <div>
                <p className="text-gray-600 text-sm">Years in Service</p>
                <p className="font-semibold text-gray-800">8</p>
              </div>
            </div>
          </section>

          {/* Platform */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-purple-700">Key Platform Issues</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Education Reform & Youth Programs</li>
              <li>Healthcare Accessibility</li>
              <li>Community Safety & Development</li>
              <li>Small Business Support</li>
            </ul>
          </section>

          {/* Learn More */}
          <section>
            <h2 className="text-2xl font-semibold mb-2 text-purple-700">Learn More</h2>
            <a
              href="https://example.com/jenifer-martinez"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:underline inline-flex items-center space-x-1"
            >
              <span>Official Profile</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </section>

          {/* Back Link */}
          <section className="text-center">
            <a
              href="/candidates"
              className="text-purple-500 hover:underline font-medium"
            >
              ← Back to Candidates
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default JeniferMartinez;
