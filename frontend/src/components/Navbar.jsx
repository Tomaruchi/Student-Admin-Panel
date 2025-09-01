// frontend/src/components/Navbar.jsx
const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="bg-gray-800/90 backdrop-blur-md border-b border-gray-700 px-6 py-4 shadow-lg">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {currentTime} • {user.role}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-gray-700/50 px-4 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-gray-300 text-sm">Online</span>
          </div>
          
          <div className="flex items-center space-x-3 bg-gray-700/50 px-4 py-2 rounded-lg">
            <div className="text-right">
              <p className="text-white font-medium text-sm">{user.name}</p>
              <p className="text-gray-400 text-xs">{user.role}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-sm font-bold">
                {user.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
