import React, { useRef, useState } from 'react';

const LiveCamera: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);

  const startCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Camera API not supported in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('Cannot access camera. Make sure it is connected and not used by another app.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      {!cameraActive ? (
        <button
          onClick={startCamera}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Use Camera
        </button>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <video ref={videoRef} className="w-64 h-48 border rounded" autoPlay muted />
          <button
            onClick={stopCamera}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Stop Camera
          </button>
        </div>
      )}
    </div>
  );
};

export default LiveCamera;
