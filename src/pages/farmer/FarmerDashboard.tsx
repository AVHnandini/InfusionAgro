import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  Package, 
  Mic, 
  FileText, 
  TrendingUp, 
  ShoppingCart, 
  Bluetooth,
  Sun,
  Droplets,
  Thermometer,
  Wind
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import FarmerNavbar from '../../components/farmer/FarmerNavbar';
import Footer from '../../components/layout/Footer';

const FarmerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [showGreeting, setShowGreeting] = useState(true);
  const [weatherData, setWeatherData] = useState<any>(null);

  useEffect(() => {
    // Hide greeting after 5 seconds
    const timer = setTimeout(() => {
      setShowGreeting(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const dashboardCards = [
    {
      title: t('dashboard.crop_prediction'),
      description: 'Get AI-powered crop recommendations based on soil and weather data',
      icon: Leaf,
      link: '/farmer/crop-prediction',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    },
    {
      title: t('dashboard.inventory'),
      description: 'Manage your crop inventory and track sales',
      icon: Package,
      link: '/farmer/inventory',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      title: t('dashboard.voice'),
      description: 'Use voice commands to navigate and search',
      icon: Mic,
      link: '/farmer/voice',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    },
    {
      title: 'Fertilizers',
      description: 'Buy organic fertilizers at fair prices for your farm',
      icon: ShoppingCart,
      link: '/farmer/fertilizers',
      color: 'bg-lime-600',
      hoverColor: 'hover:bg-lime-700'
    },
    {
      title: t('dashboard.govt_schemes'),
      description: 'Explore government schemes and subsidies',
      icon: FileText,
      link: '/farmer/government-schemes',
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600'
    },
    {
      title: t('dashboard.market_price'),
      description: 'Check current market prices and forecasts',
      icon: TrendingUp,
      link: '/farmer/market-price',
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600'
    },
    {
      title: t('dashboard.bluetooth_iot'),
      description: 'Connect and monitor IoT sensors',
      icon: Bluetooth,
      link: '/farmer/bluetooth-iot',
      color: 'bg-indigo-500',
      hoverColor: 'hover:bg-indigo-600'
    }
  ];

  return (
    <div className="app-background">
      <FarmerNavbar />
      
      {/* Animated Greeting */}
      {showGreeting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md mx-4 transform animate-bounce">
            <div className="text-center">
              <Leaf className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('dashboard.welcome')}, {user?.user_metadata?.full_name}!
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Ready to grow your farming success with INFUSION?
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Farmer Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-200">
            Manage your farm operations and access agricultural tools
          </p>
        </div>

        {/* Weather Widget */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Sun className="w-5 h-5 mr-2 text-yellow-500" />
            Weather Overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center">
              <Thermometer className="w-8 h-8 text-red-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-200">Temperature</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">28°C</p>
              </div>
            </div>
            <div className="flex items-center">
              <Droplets className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-200">Humidity</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">65%</p>
              </div>
            </div>
            <div className="flex items-center">
              <Wind className="w-8 h-8 text-gray-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-200">Wind Speed</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">12 km/h</p>
              </div>
            </div>
            <div className="flex items-center">
              <Droplets className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-200">Rainfall</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">2mm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <Link
                key={index}
                to={card.link}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 ${card.color} ${card.hoverColor} text-white rounded-lg mb-4 transition-colors`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-200 text-sm">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Active Crops
            </h4>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">12</p>
            <p className="text-sm text-gray-600 dark:text-gray-200">Currently growing</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Total Sales
            </h4>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">₹45,230</p>
            <p className="text-sm text-gray-600 dark:text-gray-200">This month</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              IoT Sensors
            </h4>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">3</p>
            <p className="text-sm text-gray-600 dark:text-gray-200">Connected devices</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FarmerDashboard;