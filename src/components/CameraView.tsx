import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Camera as CameraIcon, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CameraViewProps {
  onCapture: (base64Image: string) => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      const constraints = {
        video: {
          facingMode: 'environment', // Use back camera by default
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };
      const newStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setIsCameraReady(true);
      setError(null);
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Could not access camera. Please ensure you have granted permission.');
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const capture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(dataUrl);
      }
    }
  }, [onCapture]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-zinc-900 text-white rounded-2xl">
        <X className="w-12 h-12 text-red-500 mb-4" />
        <p className="text-lg font-medium">{error}</p>
        <button 
          onClick={startCamera}
          className="mt-6 px-6 py-2 bg-white text-black rounded-full font-semibold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-blue-900 rounded-[3.5rem] overflow-hidden shadow-2xl border-[14px] border-white ring-4 ring-blue-100">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
      />
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Toon Viewfinder */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-72 h-72 border-4 border-dashed border-white/50 rounded-[5rem] relative">
          <motion.div 
            animate={{ 
              scale: [1, 1.08, 1],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute inset-0 border-4 border-blue-400/40 rounded-[5rem]" 
          />
          <div className="absolute -top-2 -left-2 w-16 h-16 border-t-[12px] border-l-[12px] border-blue-500 rounded-tl-[3rem]" />
          <div className="absolute -top-2 -right-2 w-16 h-16 border-t-[12px] border-r-[12px] border-blue-500 rounded-tr-[3rem]" />
          <div className="absolute -bottom-2 -left-2 w-16 h-16 border-b-[12px] border-l-[12px] border-blue-500 rounded-bl-[3rem]" />
          <div className="absolute -bottom-2 -right-2 w-16 h-16 border-b-[12px] border-r-[12px] border-blue-500 rounded-br-[3rem]" />
        </div>
      </div>

      <div className="absolute bottom-12 left-0 right-0 flex justify-center items-center">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9, rotate: -5 }}
          onClick={capture}
          disabled={!isCameraReady}
          className="relative group"
        >
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
          <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center shadow-2xl border-[10px] border-blue-500 relative z-10 overflow-hidden">
            <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center">
              <CameraIcon className="w-8 h-8 text-white" />
            </div>
            {/* Cartoon Shine */}
            <div className="absolute top-2 left-4 w-4 h-8 bg-white/40 rounded-full -rotate-45" />
          </div>
        </motion.button>
      </div>

      {!isCameraReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-blue-900/90 backdrop-blur-md">
          <RefreshCw className="w-12 h-12 text-blue-400 animate-spin" />
        </div>
      )}
    </div>
  );



};
