import { Camera, Menu, X, Globe, Sun, Moon } from 'lucide-react';
import fusLogo from '../../assets/fus.jpg';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import DiseaseDetection from '../DiseaseDetection';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDiseaseDetection, setShowDiseaseDetection] = useState(false);
  const { user, signOut } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
  <nav className="bg-gray-800 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <img src={fusLogo} alt="Infusion Logo" className="w-8 h-8 rounded-full object-cover" />
                <span className="ml-2 text-xl font-bold text-white">
                  INFUSION
                </span>
              </Link>
            </div>

            {/* Center Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t('nav.home')}
              </Link>
              <button
                onClick={scrollToAbout}
                className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t('nav.about')}
              </button>
              <Link
                to="/farmer/fertilizers"
                className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Fertilizers
              </Link>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-2">
              {/* Disease Detection Camera Icon */}
              <button
                onClick={() => setShowDiseaseDetection(true)}
                className="p-2 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                title="Disease Detection"
              >
                <Camera className="w-5 h-5" />
              </button>


              {/* Language Selector */}
              <div className="relative min-w-[60px]">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'hi' | 'te')}
                  className="appearance-none bg-transparent text-gray-700 dark:text-gray-200 text-sm border-none focus:outline-none cursor-pointer pr-6 pl-2 py-1"
                >
                  <option value="en">EN</option>
                  <option value="hi">हि</option>
                  <option value="te">తెలుగు</option>
                </select>
                <Globe className="w-4 h-4 absolute right-1 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-600 dark:text-gray-300" />
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>

              {/* Theme Toggle removed */}

              {/* Auth Links */}
              {user ? (
                <button
                  onClick={signOut}
                  className="text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {t('nav.logout')}
                </button>
              ) : (
                <div className="hidden md:flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    {t('auth.login')}
                  </Link>
                  <Link
                    to="/register"
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    {t('auth.register')}
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 p-2"
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-gray-800 border-t dark:border-gray-700">
              <Link
                to="/"
                className="block text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.home')}
              </Link>
              {user && (
                <Link
                  to={user.user_metadata?.role === 'farmer' ? '/farmer/dashboard' : '/customer/dashboard'}
                  className="block text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {t('nav.dashboard')}
                </Link>
              )}
              <Link
                to="/about"
                className="block text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.about')}
              </Link>
              <Link
                to="/farmer/fertilizers"
                className="block text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Fertilizers
              </Link>
              {!user && (
                <>
                  <Link
                    to="/login"
                    className="block text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t('auth.login')}
                  </Link>
                  <Link
                    to="/register"
                    className="block bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t('auth.register')}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Disease Detection Modal */}
      {showDiseaseDetection && (
        <DiseaseDetection onClose={() => setShowDiseaseDetection(false)} />
      )}
    </>
  );
};

export default Navbar;