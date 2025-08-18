import React from 'react';
import { Link } from 'react-router-dom';
import { Vote, Users, Calendar, Shield, ChevronRight, TrendingUp } from 'lucide-react';
import Card from '../components/Card';

const Home = () => {
  const stats = [
    { label: 'Registered Voters', value: '2,456,789', icon: Users },
    { label: 'Active Elections', value: '3', icon: Calendar },
    { label: 'Candidates', value: '127', icon: Vote },
    { label: 'Polling Stations', value: '1,234', icon: Shield },
  ];

  const quickActions = [
    { title: 'Register to Vote', desc: 'Complete your voter registration', path: '/voter-registration', icon: Users },
    { title: 'View Candidates', desc: 'Learn about election candidates', path: '/candidates', icon: Vote },
    { title: 'Check Results', desc: 'View latest election results', path: '/results', icon: TrendingUp },
    { title: 'Election Info', desc: 'Get information about upcoming elections', path: '/elections', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Voice, Your Vote, Your Democracy
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Ensuring free, fair, and transparent elections for all citizens
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/voter-registration"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Register to Vote
              </Link>
              <Link
                to="/elections"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                View Elections
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center" hover>
              <stat.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => (
            <Link key={action.title} to={action.path}>
              <Card hover className="h-full">
                <div className="text-center">
                  <action.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{action.title}</h3>
                  <p className="text-gray-600 mb-4">{action.desc}</p>
                  <div className="flex items-center justify-center text-blue-600 font-medium">
                    Learn More <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* News Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Latest News & Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "New Polling Stations Added",
                desc: "Additional polling locations have been established to improve voter accessibility.",
                date: "Jan 15, 2025"
              },
              {
                title: "Voter Registration Extended",
                desc: "Registration deadline has been extended to ensure maximum participation.",
                date: "Jan 12, 2025"
              },
              {
                title: "Election Security Measures",
                desc: "Enhanced security protocols implemented for upcoming elections.",
                date: "Jan 10, 2025"
              }
            ].map((news, index) => (
              <Card key={index} hover>
                <div className="text-sm text-blue-600 font-medium mb-2">{news.date}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{news.title}</h3>
                <p className="text-gray-600">{news.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;