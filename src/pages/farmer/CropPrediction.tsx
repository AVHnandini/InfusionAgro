import React, { useState } from 'react';
import { 
  Leaf, 
  Cloud, 
  Thermometer, 
  Droplets, 
  Wind,
  Sun,
  Calendar,
  MapPin,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import FarmerNavbar from '../../components/farmer/FarmerNavbar';
import Footer from '../../components/layout/Footer';

const CropPrediction: React.FC = () => {
  const { t } = useLanguage();
  const [selectedSoilType, setSelectedSoilType] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('');
  const [location, setLocation] = useState('');
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const soilTypes = [
    { value: 'clay', label: 'Clay Soil' },
    { value: 'sandy', label: 'Sandy Soil' },
    { value: 'loamy', label: 'Loamy Soil' },
    { value: 'silt', label: 'Silt Soil' },
    { value: 'peaty', label: 'Peaty Soil' },
    { value: 'chalky', label: 'Chalky Soil' }
  ];

  const seasons = [
    { value: 'kharif', label: 'Kharif (Monsoon)' },
    { value: 'rabi', label: 'Rabi (Winter)' },
    { value: 'zaid', label: 'Zaid (Summer)' }
  ];

  const mockPredictions = [
    {
      crop: 'Rice',
      suitability: 95,
      expectedYield: '4.5 tons/hectare',
      profitability: 'High',
      waterRequirement: 'High',
      growthPeriod: '120-150 days',
      marketPrice: '₹2,200/quintal',
      icon: '🌾'
    },
    {
      crop: 'Wheat',
      suitability: 88,
      expectedYield: '3.2 tons/hectare',
      profitability: 'Medium',
      waterRequirement: 'Medium',
      growthPeriod: '120-130 days',
      marketPrice: '₹2,100/quintal',
      icon: '🌾'
    },
    {
      crop: 'Sugarcane',
      suitability: 82,
      expectedYield: '70 tons/hectare',
      profitability: 'High',
      waterRequirement: 'Very High',
      growthPeriod: '12-18 months',
      marketPrice: '₹350/quintal',
      icon: '🎋'
    }
  ];

  const handlePrediction = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setPredictions(mockPredictions);
      setLoading(false);
    }, 2000);
  };

  const getSuitabilityColor = (score: number) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 70) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getSuitabilityBg = (score: number) => {
    if (score >= 90) return 'bg-green-100 dark:bg-green-900/20';
    if (score >= 70) return 'bg-yellow-100 dark:bg-yellow-900/20';
    return 'bg-red-100 dark:bg-red-900/20';
  };

  return (
    <div className="app-background">
      <FarmerNavbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('dashboard.crop_prediction')}
          </h1>
          <p className="text-gray-600 dark:text-gray-200">
            Get AI-powered crop recommendations based on soil type, weather conditions, and market trends
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Farm Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your location"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                <Leaf className="w-4 h-4 inline mr-1" />
                Soil Type
              </label>
              <select
                value={selectedSoilType}
                onChange={(e) => setSelectedSoilType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">Select soil type</option>
                {soilTypes.map((soil) => (
                  <option key={soil.value} value={soil.value}>
                    {soil.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Season
              </label>
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">Select season</option>
                {seasons.map((season) => (
                  <option key={season.value} value={season.value}>
                    {season.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={handlePrediction}
              disabled={!selectedSoilType || !selectedSeason || !location || loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Get Crop Predictions
                </>
              )}
            </button>
          </div>
        </div>

        {/* Weather Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Cloud className="w-5 h-5 mr-2 text-blue-500" />
            Current Weather Conditions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center">
              <Thermometer className="w-6 h-6 text-red-500 mr-2" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Temperature</p>
                <p className="font-semibold text-gray-900 dark:text-white">28°C</p>
              </div>
            </div>
            <div className="flex items-center">
              <Droplets className="w-6 h-6 text-blue-500 mr-2" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Humidity</p>
                <p className="font-semibold text-gray-900 dark:text-white">65%</p>
              </div>
            </div>
            <div className="flex items-center">
              <Wind className="w-6 h-6 text-gray-500 mr-2" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</p>
                <p className="font-semibold text-gray-900 dark:text-white">12 km/h</p>
              </div>
            </div>
            <div className="flex items-center">
              <Sun className="w-6 h-6 text-yellow-500 mr-2" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">UV Index</p>
                <p className="font-semibold text-gray-900 dark:text-white">7 (High)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Predictions Results */}
        {predictions.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Recommended Crops
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {predictions.map((prediction, index) => (
                <div
                  key={index}
                  className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${getSuitabilityBg(prediction.suitability)}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <span className="text-3xl mr-3">{prediction.icon}</span>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {prediction.crop}
                      </h3>
                    </div>
                    <div className={`text-2xl font-bold ${getSuitabilityColor(prediction.suitability)}`}>
                      {prediction.suitability}%
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Expected Yield:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {prediction.expectedYield}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Profitability:</span>
                      <span className={`font-medium ${
                        prediction.profitability === 'High' 
                          ? 'text-green-600 dark:text-green-400'
                          : prediction.profitability === 'Medium'
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {prediction.profitability}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Water Need:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {prediction.waterRequirement}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Growth Period:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {prediction.growthPeriod}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Market Price:</span>
                      <span className="font-medium text-green-600 dark:text-green-400">
                        {prediction.marketPrice}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      Suitability Score: {prediction.suitability}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Tips */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
                💡 Farming Tips
              </h3>
              <ul className="space-y-2 text-blue-800 dark:text-blue-300">
                <li>• Consider crop rotation to maintain soil health</li>
                <li>• Monitor weather forecasts for optimal planting times</li>
                <li>• Use organic fertilizers to improve soil quality</li>
                <li>• Implement water-efficient irrigation systems</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CropPrediction;