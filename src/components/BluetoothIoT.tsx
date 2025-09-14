import React, { useState, useEffect } from 'react';
import { 
  Bluetooth, 
  Wifi, 
  WifiOff,
  Thermometer,
  Droplets,
  Bug,
  Battery,
  Signal,
  Settings,
  Plus,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import FarmerNavbar from './farmer/FarmerNavbar';
import Footer from './layout/Footer';

interface IoTDevice {
  id: string;
  name: string;
  type: 'soil_moisture' | 'temperature' | 'pest_detection' | 'weather';
  status: 'connected' | 'disconnected' | 'error';
  batteryLevel: number;
  signalStrength: number;
  lastReading: {
    value: number;
    unit: string;
    timestamp: string;
  };
  location: string;
}

const BluetoothIoT: React.FC = () => {
  const { t } = useLanguage();
  const [devices, setDevices] = useState<IoTDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [bluetoothSupported, setBluetoothSupported] = useState(false);

  useEffect(() => {
    // Check if Web Bluetooth API is supported
    setBluetoothSupported('bluetooth' in navigator);
    
    // Mock devices for demonstration
    setDevices([
      {
        id: '1',
        name: 'Soil Sensor #1',
        type: 'soil_moisture',
        status: 'connected',
        batteryLevel: 85,
        signalStrength: 4,
        lastReading: {
          value: 65,
          unit: '%',
          timestamp: '2024-01-20T10:30:00Z'
        },
        location: 'Field A - North'
      },
      {
        id: '2',
        name: 'Weather Station',
        type: 'weather',
        status: 'connected',
        batteryLevel: 92,
        signalStrength: 5,
        lastReading: {
          value: 28,
          unit: '°C',
          timestamp: '2024-01-20T10:25:00Z'
        },
        location: 'Field Center'
      },
      {
        id: '3',
        name: 'Pest Detector #1',
        type: 'pest_detection',
        status: 'error',
        batteryLevel: 15,
        signalStrength: 2,
        lastReading: {
          value: 3,
          unit: 'alerts',
          timestamp: '2024-01-19T18:45:00Z'
        },
        location: 'Field B - South'
      }
    ]);
  }, []);

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'soil_moisture':
        return <Droplets className="w-6 h-6" />;
      case 'temperature':
        return <Thermometer className="w-6 h-6" />;
      case 'pest_detection':
        return <Bug className="w-6 h-6" />;
      case 'weather':
        return <Wifi className="w-6 h-6" />;
      default:
        return <Bluetooth className="w-6 h-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
      case 'disconnected':
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
      case 'error':
        return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-4 h-4" />;
      case 'disconnected':
        return <WifiOff className="w-4 h-4" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Bluetooth className="w-4 h-4" />;
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-600 dark:text-green-400';
    if (level > 20) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getSignalBars = (strength: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className={`w-1 h-3 ${
          i < strength ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
        }`}
      />
    ));
  };

  const handleScanDevices = () => {
    if (!bluetoothSupported) {
      alert('Bluetooth is not supported in this browser');
      return;
    }
    
    setIsScanning(true);
    // Simulate scanning
    setTimeout(() => {
      setIsScanning(false);
    }, 3000);
  };

  const connectedDevices = devices.filter(d => d.status === 'connected').length;
  const errorDevices = devices.filter(d => d.status === 'error').length;
  const avgBattery = devices.reduce((sum, d) => sum + d.batteryLevel, 0) / devices.length;

  return (
    <div className="app-background">
      <FarmerNavbar />

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* IoT Dashboard Link */}
        <a
          href="https://infusion.infinityfreeapp.com/index.html" // TODO: Replace with your actual IoT dashboard URL
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg mb-6 font-semibold shadow"
        >
          Go to IoT Dashboard
        </a>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('dashboard.bluetooth_iot')}
          </h1>
          <p className="text-gray-600 dark:text-gray-200">
            Monitor and manage your IoT sensors and devices
          </p>
        </div>

        {/* Bluetooth Support Warning */}
        {!bluetoothSupported && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8">
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2" />
              <p className="text-yellow-800 dark:text-yellow-300">
                Web Bluetooth API is not supported in this browser. Please use Chrome, Edge, or Opera for full functionality.
              </p>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <Bluetooth className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Total Devices
                </h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {devices.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Connected
                </h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {connectedDevices}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-red-100 dark:bg-red-900 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Errors
                </h3>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {errorDevices}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 dark:bg-yellow-900 p-3 rounded-lg">
                <Battery className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Avg Battery
                </h3>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {Math.round(avgBattery)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Device Management
            </h2>
            
            <div className="flex gap-4">
              <button
                onClick={handleScanDevices}
                disabled={isScanning || !bluetoothSupported}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition-colors flex items-center"
              >
                <RefreshCw className={`w-5 h-5 mr-2 ${isScanning ? 'animate-spin' : ''}`} />
                {isScanning ? 'Scanning...' : 'Scan Devices'}
              </button>
              
              <button
                disabled={!bluetoothSupported}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition-colors flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Device
              </button>
            </div>
          </div>
        </div>

        {/* Device Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device) => (
            <div
              key={device.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
            >
              {/* Device Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg mr-3">
                    {getDeviceIcon(device.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {device.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {device.location}
                    </p>
                  </div>
                </div>
                
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <Settings className="w-5 h-5" />
                </button>
              </div>

              {/* Status */}
              <div className="mb-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(device.status)}`}>
                  {getStatusIcon(device.status)}
                  <span className="ml-1 capitalize">{device.status}</span>
                </span>
              </div>

              {/* Last Reading */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Last Reading
                </h4>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {device.lastReading.value}{device.lastReading.unit}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(device.lastReading.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Device Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center mb-1">
                    <Battery className={`w-4 h-4 mr-1 ${getBatteryColor(device.batteryLevel)}`} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Battery</span>
                  </div>
                  <span className={`text-sm font-medium ${getBatteryColor(device.batteryLevel)}`}>
                    {device.batteryLevel}%
                  </span>
                </div>
                
                <div>
                  <div className="flex items-center mb-1">
                    <Signal className="w-4 h-4 mr-1 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Signal</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getSignalBars(device.signalStrength)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {devices.length === 0 && (
          <div className="text-center py-12">
            <Bluetooth className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No devices found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start by scanning for nearby IoT devices or add a device manually.
            </p>
            <button
              onClick={handleScanDevices}
              disabled={!bluetoothSupported}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Scan for Devices
            </button>
          </div>
        )}

        {/* Information Section */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
            💡 IoT Device Tips
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-300">
            <li>• Keep devices charged and check battery levels regularly</li>
            <li>• Position sensors in representative areas of your field</li>
            <li>• Monitor signal strength and relocate if connectivity is poor</li>
            <li>• Set up alerts for critical readings and device failures</li>
            <li>• Calibrate sensors periodically for accurate measurements</li>
          </ul>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BluetoothIoT;