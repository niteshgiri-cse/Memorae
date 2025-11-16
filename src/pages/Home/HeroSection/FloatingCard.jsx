import React, { useState, useEffect } from 'react';

const FloatingCard = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative w-full h-64"> {/* Added fixed height to ensure space */}
      {/* Reminder Card - Top Left */}
      <div
        className={`hidden lg:block absolute top-10 left-2 md:left-40 bg-white rounded-2xl shadow-2xl p-5 max-w-xs transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
        }`}
        style={{ animation: 'float 3s ease-in-out infinite', zIndex: 5 }}
      >
        <div className="flex items-center gap-2 text-green-600 font-semibold text-xs mb-2">
          <span className="w-2 h-2 bg-green-600 rounded-full"></span>
          REMINDER
        </div>
        <h3 className="text-gray-900 font-semibold mb-3">
          Call the dentist<br />and make an appointment
        </h3>
        <div className="flex justify-between text-gray-500 text-sm">
          <span>Monday, 26</span>
          <span>8:00 AM</span>
        </div>
      </div>

      {/* Tasks Card - Top Right */}
      <div
        className={`hidden lg:block absolute top-10 right-20 md:right-40 bg-white rounded-2xl shadow-2xl p-5 max-w-xs transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
        }`}
        style={{ animation: 'float 3s ease-in-out infinite 0.5s', zIndex: 5 }}
      >
        <div className="flex items-center gap-2 text-purple-600 font-semibold text-xs mb-3">
          <span className="text-lg">📋</span>
          LISTS
        </div>
        <h3 className="text-gray-900 font-semibold mb-3">Your pending tasks:</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Walk Paco 🐕</li>
          <li>• Do the grocery shopping</li>
          <li>• Send a quote</li>
        </ul>
      </div>

      {/* Coming Soon Card - Bottom Center */}
      <div
        className={`hidden lg:block absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl p-5 max-w-sm transition-all duration-700 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
        style={{ animation: 'float 3s ease-in-out infinite 1s', zIndex: 5 }}
      >
        <div className="text-blue-500 font-bold text-xs mb-2 tracking-wider">COMING SOON</div>
        <div className="flex items-center gap-3">
          <div className="text-4xl text-white">📧</div>
          <p className="text-white font-semibold">
            Memorae will arrive in<br />Gmail soon!
          </p>
        </div>
      </div>
    </div>
  );
};

export default FloatingCard;