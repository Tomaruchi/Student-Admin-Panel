// frontend/src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import api from '../api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    students: 0,
    staff: 0,
    courses: 15,
    fees: 25000,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [studentsRes, staffRes] = await Promise.all([
          api.get('/students'),
          api.get('/staff'),
        ]);
        setStats(prev => ({
          ...prev,
          students: studentsRes.data.length,
          staff: staffRes.data.length,
        }));
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  // Quick Actions Handler
  const handleQuickAction = (actionType) => {
    switch (actionType) {
      case 'add-student':
        navigate('/students?action=add');
        break;
      case 'add-staff':
        navigate('/staff?action=add');
        break;
      case 'generate-report':
        alert('Generate Report feature coming soon!');
        break;
      case 'view-settings':
        navigate('/settings');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-400">Monitor your institute's performance and statistics</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card
          title="Total Students"
          value={stats.students}
          icon="👨‍🎓"
          color="blue"
          trend="+12%"
          clickable={true}
          route="/students"
        />
        <Card
          title="Total Staff"
          value={stats.staff}
          icon="👥"
          color="green"
          trend="+5%"
          clickable={true}
          route="/staff"
        />
        <Card
          title="Active Courses"
          value={stats.courses}
          icon="📚"
          color="yellow"
          trend="+8%"
          clickable={false}
        />
        <Card
          title="Total Revenue"
          value={`₹${stats.fees.toLocaleString()}`}
          icon="💰"
          color="purple"
          trend="+15%"
          clickable={false}
        />
      </div>

      {/* Additional Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {[
              { action: 'New student enrolled', time: '2 hours ago', color: 'text-green-400' },
              { action: 'Staff meeting scheduled', time: '4 hours ago', color: 'text-blue-400' },
              { action: 'Fee payment received', time: '6 hours ago', color: 'text-purple-400' },
              { action: 'Course completed', time: '8 hours ago', color: 'text-yellow-400' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                <span className="text-gray-300">{activity.action}</span>
                <span className={`text-sm ${activity.color}`}>{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-xl">
          <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { 
                name: 'Add Student', 
                icon: '➕', 
                color: 'from-blue-500 to-blue-600',
                action: 'add-student',
                description: 'Register new student'
              },
              { 
                name: 'Add Staff', 
                icon: '👤', 
                color: 'from-green-500 to-green-600',
                action: 'add-staff',
                description: 'Add new staff member'
              },
              { 
                name: 'Generate Report', 
                icon: '📊', 
                color: 'from-purple-500 to-purple-600',
                action: 'generate-report',
                description: 'Create analytics report'
              },
              { 
                name: 'Settings', 
                icon: '⚙️', 
                color: 'from-orange-500 to-orange-600',
                action: 'view-settings',
                description: 'Configure system'
              },
            ].map((action, index) => (
              <button
                key={index}
                onClick={() => handleQuickAction(action.action)}
                className={`bg-gradient-to-r ${action.color} p-4 rounded-lg text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group relative overflow-hidden`}
              >
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="text-2xl mb-2 group-hover:animate-bounce">{action.icon}</div>
                  <div className="text-sm font-semibold mb-1">{action.name}</div>
                  <div className="text-xs opacity-80">{action.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Stats Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-300 text-sm font-medium">This Month</h4>
              <p className="text-2xl font-bold text-white">New Admissions</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                {Math.floor(stats.students * 0.15)}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">📈</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-300 text-sm font-medium">Active</h4>
              <p className="text-2xl font-bold text-white">Classes Today</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                8
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">📅</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-300 text-sm font-medium">Pending</h4>
              <p className="text-2xl font-bold text-white">Fee Payments</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                {Math.floor(stats.students * 0.12)}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">💳</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
