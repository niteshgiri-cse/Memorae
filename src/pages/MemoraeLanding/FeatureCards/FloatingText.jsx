import React, { useState } from 'react';
import"./FloatingText.css"
// Floating Feature Card Component
const FloatingFeature = ({ feature, isActive, onHover, onLeave }) => (
  <div
    className={`absolute ${feature.position} transition-all duration-500 ease-out cursor-pointer z-20 ${
      isActive ? 'transform -translate-y-4 scale-110' : 'hover:-translate-y-2'
    }`}
    onMouseEnter={onHover}
    onMouseLeave={onLeave}
  >
    <div
      className={`relative px-6 py-4 rounded-2xl shadow-xl transition-all duration-500 ease-in-out
      ${isActive
        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-2xl border-2 border-white'
        : 'bg-white hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:shadow-2xl border-2 border-transparent'
      }`}
    >
      <p className={`font-semibold text-sm transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-800'}`}>
        {feature.text}
      </p>

      {isActive && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 w-48">
          <div className="bg-white rounded-lg p-3 shadow-2xl border border-gray-200 relative">
            <p className="text-xs text-gray-600 text-center font-medium">{feature.description}</p>
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-200"></div>
          </div>
        </div>
      )}

      {isActive && <div className="absolute inset-0 rounded-2xl bg-indigo-400 blur-xl opacity-50 -z-10 animate-pulse"></div>}
    </div>
  </div>
);

const FloatingText = () => {
  const [activeId, setActiveId] = useState(null);

  const features = [
    { id: 1, text: "No more mental lists", position: "top-32 left-20", description: "Organize your thoughts efficiently" },
    { id: 2, text: "No more post-its on the mirror", position: "top-64 left-12", description: "Digital reminders that never fall off" },
    { id: 3, text: "No more missed deadlines", position: "bottom-40 left-16", description: "Stay on top of all your tasks" },
    { id: 4, text: "No more missed appointments", position: "top-32 right-20", description: "Never forget important meetings" },
    { id: 5, text: "No more dead plants", position: "top-64 right-16", description: "Perfect plant care reminders" },
    { id: 6, text: "No more reminders on napkins", position: "bottom-40 right-20", description: "All your notes in one place" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br px-52 from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Decorative spiral */}
      <div className="absolute top-8 left-8 w-20 h-20">
        <div className="w-full h-full rounded-full border-8 border-indigo-600 opacity-80 animate-pulse"></div>
      </div>

      {/* Central phone mockup */}
      <div className="relative w-full h-screen flex items-center justify-center">
        <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
          <div className="w-80 h-[640px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl border-4 border-gray-800">
            <div className="w-full h-full bg-gradient-to-br from-blue-200 to-blue-100 rounded-[2.5rem] relative overflow-hidden border-2 border-white">
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl z-20"></div>

              {/* Message */}
              <div className="absolute top-24 left-0 right-0 px-8 text-center z-10">
                <p className="text-gray-800 text-lg font-medium leading-relaxed bg-white/70 backdrop-blur-sm py-3 px-4 rounded-2xl shadow-lg">
                  You're not making a mess of yourself; you're trying to do it all yourself.
                </p>
              </div>

              {/* Cute blob */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative w-48 h-48 animate-bounce-slow">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-pink-300 via-purple-400 to-blue-400 shadow-2xl transform hover:scale-110 transition-transform duration-300">
                    <div className="absolute top-16 left-12 w-8 h-10 bg-gradient-to-b from-blue-900 to-blue-800 rounded-full animate-blink">
                      <div className="absolute top-2 left-2 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div className="absolute top-16 right-12 w-8 h-10 bg-gradient-to-b from-blue-900 to-blue-800 rounded-full animate-blink">
                      <div className="absolute top-2 left-2 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-12 h-6 border-b-4 border-gray-800 rounded-b-full"></div>
                    <div className="absolute top-20 left-6 w-6 h-4 bg-pink-400 rounded-full opacity-60 animate-pulse"></div>
                    <div className="absolute top-20 right-6 w-6 h-4 bg-pink-400 rounded-full opacity-60 animate-pulse"></div>
                  </div>

                  <div className="absolute -bottom-4 -right-4 w-16 h-1 bg-gradient-to-r from-purple-300 to-blue-300 transform rotate-45 animate-ping"></div>
                  <div className="absolute -bottom-6 -right-2 w-12 h-1 bg-gradient-to-r from-purple-300 to-blue-300 transform rotate-45 animate-ping animation-delay-1000"></div>
                </div>
              </div>

              {/* Bottom landscape */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-green-400 to-green-600 rounded-b-[2.5rem] overflow-hidden">
                <div className="absolute top-4 left-8 w-16 h-12 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute top-2 right-12 w-20 h-16 bg-green-500 rounded-full animate-pulse animation-delay-500"></div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-green-700 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating feature boxes */}
        {features.map((feature) => (
          <FloatingFeature
            key={feature.id}
            feature={feature}
            isActive={activeId === feature.id}
            onHover={() => setActiveId(feature.id)}
            onLeave={() => setActiveId(null)}
          />
        ))}
      </div>

      {/* Bottom right blob */}
      <div className="absolute bottom-8 right-8 w-24 h-24 animate-bounce">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 opacity-60"></div>
      </div>
    </div>
  );
};

export default FloatingText;
