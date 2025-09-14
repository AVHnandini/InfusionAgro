import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Users, TrendingUp } from 'lucide-react';
import fusLogo from '../assets/fus.jpg';
import { useLanguage } from '../contexts/LanguageContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Minimal live camera component
const LiveCamera: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  React.useEffect(() => {
    const startCamera = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Camera not supported in this browser');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (err) {
        console.error('Camera error:', err);
        alert('Cannot access camera. Please check permissions or use HTTPS.');
      }
    };

    startCamera();

    return () => {
      // Stop camera on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <video
        ref={videoRef}
        className="rounded-lg border w-80 h-60 object-cover"
        autoPlay
        muted
      />
      <button
        className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
        onClick={onClose}
      >
        Close Camera
      </button>
    </div>
  );
};

const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const [showCamera, setShowCamera] = React.useState(false);

  const heroImages = [
    'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/1459347/pexels-photo-1459347.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="app-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                <span className="text-green-600 dark:text-green-300">{t('home.title')}</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-200 mb-6">
                {t('home.subtitle')}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
                {t('home.description')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/register?role=farmer"
                  className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-green-900 dark:text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  <img src={fusLogo} alt="Farmer Icon" className="w-5 h-5 mr-2 rounded-full object-cover inline" />
                  {t('home.farmer_cta')}
                </Link>
                <Link
                  to="/register?role=customer"
                  className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-green-900 dark:text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  <Users className="w-5 h-5 mr-2" aria-label="Customer Icon" />
                  {t('home.customer_cta')}
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-w-16 aspect-h-12 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={heroImages[currentIndex]}
                  alt={t('home.carousel_alt')}
                  loading="lazy"
                  className="w-full h-96 object-cover transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('features.title')}</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">{t('features.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-green-100 dark:bg-green-900/20">
              <button
                role="button"
                aria-label="Open Camera"
                className="w-12 h-12 text-green-400 mx-auto mb-4 hover:scale-110 transition-transform"
                onClick={() => setShowCamera(true)}
              >
                <Camera className="w-12 h-12" />
              </button>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('features.disease_detection')}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t('features.disease_detection_desc')}</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-blue-100 dark:bg-blue-900/20">
              <TrendingUp className="w-12 h-12 text-blue-400 mx-auto mb-4" aria-label="Crop Prediction Icon" />
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('features.crop_prediction')}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t('features.crop_prediction_desc')}</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-purple-100 dark:bg-purple-900/20">
              <Users className="w-12 h-12 text-purple-400 mx-auto mb-4" aria-label="Direct Market Icon" />
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('features.direct_market')}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t('features.direct_market_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Camera Section */}
      {showCamera && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Live Camera</h3>
            <LiveCamera onClose={() => setShowCamera(false)} />
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default HomePage;
