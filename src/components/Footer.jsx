import React, { useState } from 'react';
import { Vote, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Vote className="h-8 w-8" />
              <span className="font-bold text-xl">Election Commission</span>
            </div>
            <p className="text-gray-300 mb-4">
              Ensuring free, fair, and transparent elections for all citizens. 
              Your vote matters, and we're here to protect your democratic rights.
            </p>

            {/* Newsletter Subscription */}
            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-2">Subscribe for Updates</h3>
              {subscribed ? (
                <p className="text-green-400">Thank you for subscribing!</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="px-3 py-2 rounded text-gray-800 flex-1"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded transition"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold">F</div>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <div className="w-6 h-6 bg-blue-400 rounded flex items-center justify-center text-white font-bold">T</div>
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <div className="w-6 h-6 bg-blue-700 rounded flex items-center justify-center text-white font-bold">L</div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/elections" className="text-gray-300 hover:text-white transition-colors">Current Elections</a></li>
              <li><a href="/voter-registration" className="text-gray-300 hover:text-white transition-colors">Register to Vote</a></li>
              <li><a href="/candidates" className="text-gray-300 hover:text-white transition-colors">View Candidates</a></li>
              <li><a href="/results" className="text-gray-300 hover:text-white transition-colors">Election Results</a></li>
            </ul>
          </div>

          {/* Contact & Recent Results */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 mb-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-gray-300">info@electioncommission.gov</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-gray-300">123 Democracy Ave, Capital City</span>
              </div>
            </div>

            {/* Recent Election Highlights */}
            <h3 className="text-lg font-semibold mb-2">Recent Results</h3>
            <ul className="text-gray-300 space-y-1">
              <li>🏛️ Mumbai: Party A won 120 seats</li>
              <li>🏛️ Delhi: Party B won 134 seats</li>
              <li>🏛️ Bengaluru: Party C won 80 seats</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-300 text-center md:text-left">
            © 2025 Election Commission. All rights reserved. | Privacy Policy | Terms of Service
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 flex items-center gap-1 text-gray-300 hover:text-white transition"
          >
            <ArrowUp className="h-4 w-4" /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
