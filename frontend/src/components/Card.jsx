// frontend/src/components/Card.jsx
import { useNavigate } from 'react-router-dom';

const Card = ({ title, value, icon, color = "blue", trend, clickable = false, route }) => {
  const navigate = useNavigate();
  
  const handleCardClick = () => {
    if (clickable && route) {
      navigate(route);
    }
  };

  const colorClasses = {
    blue: {
      bg: "from-blue-600 to-blue-700",
      icon: "from-blue-400 to-blue-500",
      border: "border-blue-500/20"
    },
    green: {
      bg: "from-green-600 to-green-700", 
      icon: "from-green-400 to-green-500",
      border: "border-green-500/20"
    },
    yellow: {
      bg: "from-yellow-600 to-yellow-700",
      icon: "from-yellow-400 to-yellow-500", 
      border: "border-yellow-500/20"
    },
    purple: {
      bg: "from-purple-600 to-purple-700",
      icon: "from-purple-400 to-purple-500",
      border: "border-purple-500/20"
    },
  };

  return (
    <div 
      className={`bg-gray-800/50 backdrop-blur-sm border ${colorClasses[color].border} rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${
        clickable ? 'cursor-pointer' : ''
      }`}
      onClick={handleCardClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`bg-gradient-to-r ${colorClasses[color].icon} rounded-xl p-3 text-white shadow-lg`}>
            <span className="text-2xl">{icon}</span>
          </div>
          <div>
            <h2 className="text-gray-300 text-sm font-medium">{title}</h2>
            <p className="text-3xl font-bold text-white mt-1">{value}</p>
            {trend && (
              <div className="flex items-center mt-2">
                <span className="text-green-400 text-sm">↗ {trend}</span>
                <span className="text-gray-400 text-xs ml-1">vs last month</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
