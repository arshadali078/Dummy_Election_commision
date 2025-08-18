import React from 'react';
import { Shield, Eye, Users, Award } from 'lucide-react';
import Card from '../components/Card';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Integrity",
      desc: "We maintain the highest standards of integrity in all electoral processes."
    },
    {
      icon: Eye,
      title: "Transparency",
      desc: "Every aspect of our operations is open to public scrutiny and review."
    },
    {
      icon: Users,
      title: "Inclusivity",
      desc: "We ensure every eligible citizen has equal access to participate in democracy."
    },
    {
      icon: Award,
      title: "Excellence",
      desc: "We strive for excellence in service delivery and electoral administration."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About the Election Commission</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Dedicated to ensuring free, fair, and transparent elections that uphold the democratic values of our nation.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6">
              The Election Commission is an independent constitutional body responsible for conducting free, fair, 
              and transparent elections. We are committed to maintaining the integrity of the electoral process 
              and ensuring that every citizen's right to vote is protected and respected.
            </p>
            <p className="text-lg text-gray-600">
              Our mission is to strengthen democracy by facilitating inclusive participation, maintaining 
              electoral rolls, and implementing robust security measures that instill confidence in the 
              electoral system.
            </p>
          </div>
          <div className="bg-blue-50 p-8 rounded-lg">
            <blockquote className="text-xl font-medium text-gray-900 mb-4">
              "Democracy is not just a political system; it's a way of life that requires active participation 
              from every citizen."
            </blockquote>
            <cite className="text-gray-600">- Chief Election Commissioner</cite>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} hover className="text-center">
                <value.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our History</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">1950 - Foundation</h3>
                <p className="text-gray-600">
                  The Election Commission was established as an independent constitutional body to oversee elections.
                </p>
              </div>
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">1975 - Expansion</h3>
                <p className="text-gray-600">
                  Extended mandate to include state and local elections, strengthening democratic governance at all levels.
                </p>
              </div>
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">2000 - Digital Revolution</h3>
                <p className="text-gray-600">
                  Introduced electronic voting systems and digital voter registration to improve efficiency and accessibility.
                </p>
              </div>
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">2020 - Modern Era</h3>
                <p className="text-gray-600">
                  Implemented advanced security measures and online services to adapt to changing technological landscape.
                </p>
              </div>
            </div>
          </div>
          
          <Card title="Key Statistics">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">75</div>
                <div className="text-gray-600">Years of Service</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Elections Conducted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
                <div className="text-gray-600">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600">Citizen Support</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;