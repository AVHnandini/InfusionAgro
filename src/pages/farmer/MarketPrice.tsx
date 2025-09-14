import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  MapPin,
  BarChart3,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import FarmerNavbar from '../../components/farmer/FarmerNavbar';
import Footer from '../../components/layout/Footer';

interface MarketData {
  id: string;
  crop: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  changePercent: number;
  market: string;
  date: string;
  unit: string;
  quality: string;
}

const MarketPrice: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMarket, setSelectedMarket] = useState('all');
  const [loading, setLoading] = useState(false);

  const mockMarketData: MarketData[] = [
    {
      id: '8',
      crop: 'Chillies',
      currentPrice: 3500,
      previousPrice: 3400,
      change: 100,
      changePercent: 2.94,
      market: 'Andhra Pradesh',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Grade A'
    },
    {
      id: '1',
      crop: 'Rice (Basmati)',
      currentPrice: 2200,
      previousPrice: 2150,
      change: 50,
      changePercent: 2.33,
      market: 'Delhi',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Grade A'
    },
    {
      id: '2',
      crop: 'Wheat',
      currentPrice: 2100,
      previousPrice: 2120,
      change: -20,
      changePercent: -0.94,
      market: 'Punjab',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'FAQ'
    },
    {
      id: '3',
      crop: 'Tomato',
      currentPrice: 4000,
      previousPrice: 3500,
      change: 500,
      changePercent: 14.29,
      market: 'Maharashtra',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Grade I'
    },
    {
      id: '4',
      crop: 'Onion',
      currentPrice: 1800,
      previousPrice: 2000,
      change: -200,
      changePercent: -10.0,
      market: 'Karnataka',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Medium'
    },
    {
      id: '5',
      crop: 'Sugarcane',
      currentPrice: 350,
      previousPrice: 340,
      change: 10,
      changePercent: 2.94,
      market: 'Uttar Pradesh',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Good'
    },
    {
      id: '6',
      crop: 'Cotton',
      currentPrice: 5800,
      previousPrice: 5600,
      change: 200,
      changePercent: 3.57,
      market: 'Gujarat',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Medium Staple'
    },
    {
      id: '7',
      crop: 'Soybean',
      currentPrice: 4200,
      previousPrice: 4300,
      change: -100,
      changePercent: -2.33,
      market: 'Madhya Pradesh',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'FAQ'
    },
    {
      id: '8',
      crop: 'Maize',
      currentPrice: 1850,
      previousPrice: 1800,
      change: 50,
      changePercent: 2.78,
      market: 'Bihar',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Yellow'
    },
    {
      id: '9',
      crop: 'Potato',
      currentPrice: 1200,
      previousPrice: 1400,
      change: -200,
      changePercent: -14.29,
      market: 'West Bengal',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'Medium'
    },
    {
      id: '10',
      crop: 'Mustard',
      currentPrice: 5200,
      previousPrice: 5100,
      change: 100,
      changePercent: 1.96,
      market: 'Rajasthan',
      date: '2024-01-20',
      unit: 'quintal',
      quality: 'FAQ'
    }
  ];

  const markets = ['Andhra Pradesh', 'Delhi', 'Punjab', 'Maharashtra', 'Karnataka', 'Uttar Pradesh', 'Tamil Nadu', 'Haryana'];

  const filteredData = mockMarketData.filter(item => {
    const matchesSearch = item.crop.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMarket = selectedMarket === 'all' || item.market === selectedMarket;
    return matchesSearch && matchesMarket;
  });

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  const getPriceChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600 dark:text-green-400';
    if (change < 0) return 'text-red-600 dark:text-red-400';
    return 'text-gray-600 dark:text-gray-400';
  };

  const getPriceChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4" />;
    if (change < 0) return <TrendingDown className="w-4 h-4" />;
    return <div className="w-4 h-4" />;
  };

  const averagePrice = filteredData.reduce((sum, item) => sum + item.currentPrice, 0) / filteredData.length;
  const positiveChanges = filteredData.filter(item => item.change > 0).length;
  const negativeChanges = filteredData.filter(item => item.change < 0).length;

  return (
    <div className="app-background">
      <FarmerNavbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('dashboard.market_price')}
          </h1>
          <p className="text-gray-600 dark:text-gray-200">
            Real-time market prices and trends for agricultural commodities
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          
           markets 
                </h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  ₹{Math.round(averagePrice)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Price Up
                </h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {positiveChanges}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-red-100 dark:bg-red-900 p-3 rounded-lg">
                <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Price Down
                </h3>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {negativeChanges}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Markets
                </h3>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {markets.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search crops..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <select
                value={selectedMarket}
                onChange={(e) => setSelectedMarket(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Markets</option>
                {markets.map((market) => (
                  <option key={market} value={market}>
                    {market}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleRefresh}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-green-900 dark:text-white px-6 py-2 rounded-lg transition-colors flex items-center"
            >
              <RefreshCw className={`w-5 h-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Market Price Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Commodity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Market
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Current Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Previous Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Quality
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.crop}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        per {item.unit}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900 dark:text-white">
                          {item.market}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      ₹{item.currentPrice.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      ₹{item.previousPrice.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center text-sm font-medium ${getPriceChangeColor(item.change)}`}>
                        {getPriceChangeIcon(item.change)}
                        <span className="ml-1">
                          ₹{Math.abs(item.change)} ({Math.abs(item.changePercent).toFixed(2)}%)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {item.quality}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No market data found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}

        {/* Market Insights */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2" />
            Market Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-800 dark:text-blue-300">
            <div>
              <h4 className="font-medium mb-2">Price Trends</h4>
              <ul className="space-y-1 text-sm">
                <li>• Tomato prices showing strong upward trend (+14.29%)</li>
                <li>• Rice (Basmati) maintaining steady growth (+2.33%)</li>
                <li>• Onion prices declining due to good harvest (-10%)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Market Tips</h4>
              <ul className="space-y-1 text-sm">
                <li>• Monitor seasonal price patterns for better timing</li>
                <li>• Consider storage options during price dips</li>
                <li>• Diversify crops to reduce market risk</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MarketPrice;