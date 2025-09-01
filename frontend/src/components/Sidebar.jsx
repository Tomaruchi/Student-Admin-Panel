// frontend/src/components/Sidebar.jsx
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊', color: 'from-blue-500 to-blue-600' },
    { name: 'Students', path: '/students', icon: '👨‍🎓', color: 'from-green-500 to-green-600' },
    { name: 'Staff', path: '/staff', icon: '👥', color: 'from-purple-500 to-purple-600' },
    { name: 'Settings', path: '/settings', icon: '⚙️', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 text-white w-64 min-h-screen p-4 shadow-2xl">
      <div className="mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Admin Panel
            </h1>
            <p className="text-gray-400 text-xs">Management System</p>
          </div>
        </div>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`group flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
              location.pathname === item.path
                ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
            }`}
          >
            <span className="text-2xl group-hover:animate-bounce">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
            {location.pathname === item.path && (
              <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
            )}
          </Link>
        ))}
        
        <div className="pt-4 mt-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="group flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-600/20 hover:text-red-400 w-full text-left transition-all duration-300"
          >
            <span className="text-2xl group-hover:animate-bounce">🚪</span>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
