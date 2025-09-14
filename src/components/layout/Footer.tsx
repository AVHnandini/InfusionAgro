import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import fusLogo from '../../assets/fus.jpg';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <img src={fusLogo} alt="Infusion Logo" className="w-8 h-8 rounded-full object-cover" />
              <span className="ml-2 text-2xl font-bold">INFUSION</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Empowering farmers with AI-powered crop prediction, disease detection, and direct market access. 
              Building a sustainable future for agriculture.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-gray-300">
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm">contact@infusion.ag</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-green-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-green-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/disease-detection" className="text-gray-300 hover:text-green-400 transition-colors">
                  Disease Detection
                </Link>
              </li>
              <li>
                <Link to="/register?role=farmer" className="text-gray-300 hover:text-green-400 transition-colors">
                  For Farmers
                </Link>
              </li>
              <li>
                <Link to="/register?role=customer" className="text-gray-300 hover:text-green-400 transition-colors">
                  For Customers
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Crop Prediction</li>
              <li>Disease Detection</li>
              <li>Market Price Forecast</li>
              <li>Government Schemes</li>
              <li>IoT Integration</li>
              <li>Voice Assistant</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 INFUSION. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/support" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;