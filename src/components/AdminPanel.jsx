import React, { useState } from 'react';
import { BarChart3, Users, Calendar, FileText, Settings, Plus, Edit, Trash2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Navbar from '../components/Navbar'; // ✅ import Navbar

const AdminPanel = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Registered Voters', value: '2,456,789', change: '+2.1%', icon: Users },
    { label: 'Active Elections', value: '3', change: '+1', icon: Calendar },
    { label: 'Polling Stations', value: '1,234', change: '0', icon: FileText },
    { label: 'Candidates', value: '127', change: '+15', icon: Users },
  ];

  const recentActivity = [
    { action: 'New voter registration', user: 'System', time: '5 minutes ago' },
    { action: 'Election created', user: 'Admin', time: '1 hour ago' },
    { action: 'Candidate approved', user: 'Admin', time: '2 hours ago' },
    { action: 'Polling station updated', user: 'Staff', time: '3 hours ago' },
    { action: 'Results published', user: 'Admin', time: '5 hours ago' },
  ];

  const elections = [
    { id: 1, title: 'Prime Minister Election 2025', date: 'Nov 8, 2025', status: 'Upcoming', candidates: 8 },
    { id: 2, title: 'State Governor Elections', date: 'Sep 15, 2025', status: 'Upcoming', candidates: 12 },
    { id: 3, title: 'City Council Elections', date: 'Jun 12, 2025', status: 'Registration Open', candidates: 45 },
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Dashboard content */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-gray-600'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Activity + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Recent Activity">
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex justify-between items-start py-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">by {activity.user}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Quick Actions">
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: 'Add Election', icon: Plus, color: 'blue' },
              { title: 'Manage Users', icon: Users, color: 'green' },
              { title: 'View Reports', icon: BarChart3, color: 'purple' },
              { title: 'System Settings', icon: Settings, color: 'orange' },
            ].map((action, index) => (
              <button
                key={index}
                className={`p-4 border-2 border-dashed rounded-lg transition-colors text-center
                  ${action.color === 'blue' ? 'border-blue-300 hover:bg-blue-50 text-blue-600' :
                    action.color === 'green' ? 'border-green-300 hover:bg-green-50 text-green-600' :
                    action.color === 'purple' ? 'border-purple-300 hover:bg-purple-50 text-purple-600' :
                    'border-orange-300 hover:bg-orange-50 text-orange-600'}`}
              >
                <action.icon className="h-8 w-8 mx-auto mb-2" />
                <span className="text-sm font-medium text-gray-700">{action.title}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderElections = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Manage Elections</h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Election
        </button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Election</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Candidates</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {elections.map((election) => (
                <tr key={election.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{election.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{election.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                      ${election.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                        election.status === 'Registration Open' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'}`}>
                      {election.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{election.candidates}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'elections':
        return renderElections();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ✅ Global Navbar */}
      <Navbar />

      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className="flex-1 lg:ml-0">
          {/* Content */}
          <div className="p-4 sm:p-6 lg:p-8">
            {renderContent()}
          </div>
        </div>

        {/* Sidebar overlay for mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
