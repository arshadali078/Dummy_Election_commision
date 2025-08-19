// src/pages/SarahJohnson.jsx
import React from 'react';
import { Trophy, MapPin, Users, ExternalLink } from 'lucide-react';

const SarahJohnson = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-indigo-600 p-6 text-white text-center">
          <img
            src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Sarah Johnson"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white"
          />
          <h1 className="text-3xl font-bold">Sarah Johnson</h1>
          <p className="text-lg opacity-90">Democratic Party • President</p>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-6">
          {/* Bio */}
          <section>
            <h2 className="text-2xl font-semibold mb-2">Biography</h2>
            <p className="text-gray-700 leading-relaxed">
              Sarah Johnson is a former governor and current senator with a long-standing record of championing healthcare reform, climate initiatives, and economic equality. Known for her passionate advocacy and leadership, she’s committed to building a fairer society.
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Trophy className="text-indigo-600" />
              <div>
                <p className="text-gray-600 text-sm">Endorsements</p>
                <p className="font-semibold text-gray-800">12</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="text-indigo-600" />
              <div>
                <p className="text-gray-600 text-sm">Senator Experience (years)</p>
                <p className="font-semibold text-gray-800">8</p>
              </div>
            </div>
          </section>

          {/* Platform */}
          <section>
            <h2 className="text-2xl font-semibold mb-2">Key Platform Issues</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Healthcare Reform</li>
              <li>Climate Action</li>
              <li>Economic Equality</li>
            </ul>
          </section>

          {/* Contact or Source */}
          <section>
            <h2 className="text-2xl font-semibold mb-2">Learn More</h2>
            <a
              href="https://example.com/sarah-johnson"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline inline-flex items-center space-x-1"
            >
              <span>Official Profile</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </section>

          {/* Back Link */}
          <section className="text-center">
            <a
              href="/candidates"
              className="text-indigo-500 hover:underline font-medium"
            >
              ← Back to Candidates
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SarahJohnson;
