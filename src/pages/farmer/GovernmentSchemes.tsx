import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter,
  ExternalLink,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import FarmerNavbar from '../../components/farmer/FarmerNavbar';
import Footer from '../../components/layout/Footer';

interface Scheme {
  id: string;
  name: string;
  description: string;
  eligibility: string[];
  benefits: string;
  applicationDeadline: string;
  status: 'active' | 'upcoming' | 'expired';
  category: string;
  subsidyAmount: string;
  targetBeneficiaries: string;
  applicationLink: string;
}

const GovernmentSchemes: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const mockSchemes: Scheme[] = [
    {
      id: '1',
      name: 'PM-KISAN Scheme',
      description: 'Direct income support to farmers providing ₹6,000 per year in three equal installments',
      eligibility: ['Small and marginal farmers', 'Land holding up to 2 hectares', 'Valid Aadhaar card required'],
      benefits: '₹6,000 per year in three installments of ₹2,000 each',
      applicationDeadline: '2024-03-31',
      status: 'active',
      category: 'Income Support',
      subsidyAmount: '₹6,000/year',
      targetBeneficiaries: 'Small & Marginal Farmers',
      applicationLink: 'https://pmkisan.gov.in'
    },
    {
      id: '2',
      name: 'Soil Health Card Scheme',
      description: 'Provides soil health cards to farmers with recommendations for appropriate nutrients and fertilizers',
      eligibility: ['All farmers', 'Valid land documents', 'Registered mobile number'],
      benefits: 'Free soil testing and nutrient recommendations',
      applicationDeadline: '2024-06-30',
      status: 'active',
      category: 'Soil Health',
      subsidyAmount: 'Free Service',
      targetBeneficiaries: 'All Farmers',
      applicationLink: 'https://soilhealth.dac.gov.in'
    },
    {
      id: '3',
      name: 'Pradhan Mantri Fasal Bima Yojana',
      description: 'Crop insurance scheme providing financial support to farmers in case of crop failure',
      eligibility: ['All farmers', 'Crop cultivation proof', 'Bank account details'],
      benefits: 'Insurance coverage for crop losses due to natural calamities',
      applicationDeadline: '2024-04-15',
      status: 'active',
      category: 'Insurance',
      subsidyAmount: 'Up to ₹2 lakh',
      targetBeneficiaries: 'All Farmers',
      applicationLink: 'https://pmfby.gov.in'
    },
    {
      id: '4',
      name: 'Kisan Credit Card',
      description: 'Provides farmers with timely access to credit for their cultivation and other needs',
      eligibility: ['Farmers with land ownership', 'Good credit history', 'Valid KYC documents'],
      benefits: 'Easy access to credit at subsidized interest rates',
      applicationDeadline: '2024-12-31',
      status: 'active',
      category: 'Credit',
      subsidyAmount: 'Up to ₹3 lakh',
      targetBeneficiaries: 'Land-owning Farmers',
      applicationLink: 'https://kcc.gov.in'
    },
    {
      id: '5',
      name: 'Organic Farming Promotion',
      description: 'Financial assistance for farmers adopting organic farming practices',
      eligibility: ['Farmers willing to adopt organic practices', 'Minimum 1 acre land', 'Training completion'],
      benefits: 'Subsidy on organic inputs and certification support',
      applicationDeadline: '2024-05-20',
      status: 'upcoming',
      category: 'Organic Farming',
      subsidyAmount: '₹50,000/hectare',
      targetBeneficiaries: 'Progressive Farmers',
      applicationLink: 'https://organic.gov.in'
    }
  ];

  const categories = [
    'Income Support',
    'Soil Health',
    'Insurance',
    'Credit',
    'Organic Farming',
    'Technology',
    'Marketing'
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
      case 'upcoming':
        return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20';
      case 'expired':
        return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'upcoming':
        return <Clock className="w-4 h-4" />;
      case 'expired':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const filteredSchemes = mockSchemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeSchemes = mockSchemes.filter(scheme => scheme.status === 'active').length;
  const upcomingSchemes = mockSchemes.filter(scheme => scheme.status === 'upcoming').length;

  return (
    <div className="app-background">
      <FarmerNavbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('dashboard.govt_schemes')}
          </h1>
          <p className="text-gray-600 dark:text-gray-200">
            Explore government schemes and subsidies available for farmers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Active Schemes
                </h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {activeSchemes}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Upcoming
                </h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {upcomingSchemes}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Total Schemes
                </h3>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {mockSchemes.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {scheme.name}
                  </h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(scheme.status)}`}>
                    {getStatusIcon(scheme.status)}
                    <span className="ml-1 capitalize">{scheme.status}</span>
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {scheme.description}
              </p>

              {/* Key Information */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 text-green-500 mr-2" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Subsidy</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {scheme.subsidyAmount}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Users className="w-4 h-4 text-blue-500 mr-2" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Target</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {scheme.targetBeneficiaries}
                    </p>
                  </div>
                </div>
              </div>

              {/* Deadline */}
              <div className="flex items-center mb-4">
                <Calendar className="w-4 h-4 text-orange-500 mr-2" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Application Deadline</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {new Date(scheme.applicationDeadline).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Eligibility */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Eligibility Criteria:
                </h4>
                <ul className="space-y-1">
                  {scheme.eligibility.slice(0, 2).map((criteria, index) => (
                    <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                      {criteria}
                    </li>
                  ))}
                  {scheme.eligibility.length > 2 && (
                    <li className="text-sm text-gray-500 dark:text-gray-400">
                      +{scheme.eligibility.length - 2} more criteria
                    </li>
                  )}
                </ul>
              </div>

              {/* Action Button */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Category: {scheme.category}
                </span>
                <a
                  href={scheme.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Apply Now
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No schemes found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}

        {/* Information Section */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
            💡 Application Tips
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-300">
            <li>• Keep all required documents ready before applying</li>
            <li>• Apply well before the deadline to avoid last-minute issues</li>
            <li>• Ensure your Aadhaar and bank account details are updated</li>
            <li>• Contact local agriculture officers for assistance</li>
            <li>• Save application reference numbers for future tracking</li>
          </ul>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default GovernmentSchemes;