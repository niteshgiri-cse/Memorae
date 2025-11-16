import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState(null);
  const videoRef = useRef(null);

  // PASTE YOUR VIDEO URL HERE - Replace the URL below with your actual video URL
  const videoUrl = "https://www.w3schools.com/html/mov_bbb.mp4"; // ← REPLACE THIS URL

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoRef.current.requestFullscreen();
    }
  };

  // Auto-hide controls after 3 seconds when playing
  useEffect(() => {
    if (isPlaying && showControls) {
      const timeout = setTimeout(() => {
        setShowControls(false);
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [isPlaying, showControls]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (controlsTimeout) {
        clearTimeout(controlsTimeout);
      }
    };
  }, [controlsTimeout]);

  const handleMouseEnter = () => {
    setShowControls(true);
    if (controlsTimeout) {
      clearTimeout(controlsTimeout);
    }
  };

  const handleMouseLeave = () => {
    if (isPlaying) {
      const timeout = setTimeout(() => {
        setShowControls(false);
      }, 2000);
      setControlsTimeout(timeout);
    }
  };

  const handleVideoClick = () => {
    togglePlay();
  };

  const handlePlayButtonClick = (e) => {
    e.stopPropagation(); // Prevent event bubbling to video element
    togglePlay();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-300 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-5xl">
        <div 
          className="relative bg-gradient-to-br from-gray-100 to-blue-100 rounded-3xl overflow-hidden shadow-2xl aspect-video"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Video Element */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            onClick={handleVideoClick}
            onEnded={() => setIsPlaying(false)}
            preload="metadata"
            playsInline
          >
            {/* 
              REPLACE THE SOURCE URL WITH YOUR VIDEO URL 
              You can also add multiple sources for better browser compatibility
            */}
            <source src={videoUrl} type="video/mp4" />
            <source src={videoUrl.replace('.mp4', '.webm')} type="video/webm" />
            Your browser does not support the video tag.
          </video>

          {/* Play Button Overlay */}
          {!isPlaying && (
            <div 
              className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black bg-opacity-20 backdrop-blur-sm transition-all duration-300"
              onClick={handlePlayButtonClick}
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-50 scale-110"></div>
                
                {/* Play button */}
                <div className="relative bg-white rounded-full p-6 sm:p-8 shadow-2xl hover:scale-110 transition-transform duration-300">
                  <Play className="w-12 h-12 sm:w-16 sm:h-16 text-gray-800 fill-gray-800" style={{ marginLeft: '4px' }} />
                </div>
              </div>
            </div>
          )}

          {/* Text Overlay */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight drop-shadow-lg">
                  Let's <span className="inline-block w-16 sm:w-20"></span> Test
                </h1>
              </div>
            </div>
          )}

          {/* Video Controls */}
          <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-6 transition-opacity duration-300 ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="flex items-center justify-between">
              <button
                onClick={togglePlay}
                className="text-white hover:text-blue-300 transition-colors p-2 rounded-full hover:bg-white/10"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="w-5 h-5 sm:w-6 sm:h-6" /> : <Play className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>

              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-blue-300 transition-colors p-2 rounded-full hover:bg-white/10"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" /> : <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />}
                </button>

                <button
                  onClick={toggleFullscreen}
                  className="text-white hover:text-blue-300 transition-colors p-2 rounded-full hover:bg-white/10"
                  aria-label="Enter fullscreen"
                >
                  <Maximize className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}