import React, { useRef, useState, useEffect } from 'react';
import { Camera, Upload, X } from 'lucide-react';

interface DiseaseDetectionProps {
  onClose?: () => void;
}

const DiseaseDetection: React.FC<DiseaseDetectionProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Start camera
  const startCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Camera not supported in this browser');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setCameraActive(true);
      setSelectedImage(null); // clear uploaded image
    } catch (err) {
      console.error('Camera error:', err);
      alert('Cannot access camera. Allow camera permissions and use HTTPS.');
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  // Capture photo from video
  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const capturedImage = canvas.toDataURL('image/jpeg');
      setSelectedImage(capturedImage);
      stopCamera();
    }
  };

  // Upload image
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
      stopCamera();
    };
    reader.readAsDataURL(file);
  };

  // Play the camera stream when active
  useEffect(() => {
    if (videoRef.current && cameraActive && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(err => console.error(err));
    }
  }, [cameraActive]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-3xl p-6 relative">
      {/* Close button */}
      {onClose && (
        <button
          onClick={() => {
            stopCamera();
            onClose();
          }}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <X className="w-6 h-6" />
        </button>
      )}

      {/* Upload / Camera buttons */}
      {!cameraActive && !selectedImage && (
        <div className="flex flex-col items-center gap-4">
          <button
            className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-5 h-5 mr-2" /> Upload Image
          </button>

          <button
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
            onClick={startCamera}
          >
            <Camera className="w-5 h-5 mr-2" /> Use Camera
          </button>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      )}

      {/* Camera view */}
      {cameraActive && (
        <div className="flex flex-col items-center gap-4 bg-gray-100 p-2 rounded-lg">
          <video
            ref={videoRef}
            className="rounded-lg border w-80 h-60 object-cover"
            autoPlay
            muted
            playsInline
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={capturePhoto}
              className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded shadow"
            >
              Capture Photo
            </button>
            <button
              onClick={stopCamera}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow"
            >
              Stop Camera
            </button>
          </div>
        </div>
      )}

      {/* Selected or captured image */}
      {selectedImage && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <img
            src={selectedImage}
            alt="Selected"
            className="w-80 h-60 object-cover rounded-lg border"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setSelectedImage(null)}
              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
            >
              Remove Image
            </button>
            <button
              onClick={startCamera}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              Retake Photo
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiseaseDetection;
