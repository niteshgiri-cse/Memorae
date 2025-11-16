import React, { useState, useRef, useEffect } from 'react';
import { Search, Mic, Image, MessageCircle, Clock, Sparkles } from 'lucide-react';

const AboutAI = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const slides = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Capture instantly",
      description: "Send a message, a voice note, or a screenshot. Memorae remembers it for you."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Organize automatically",
      description: "Your ideas, links, and conversations are grouped by context, people, and intent."
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Recover without searching",
      description: "Tell Memorae what you want to retrieve. Memorae finds and displays the correct memory instantly."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Act intelligently",
      description: "Memorae gives you reminders, suggestions, and automatically activates follow-ups"
    }
  ];

  const searchExamples = [
    "Find that restaurant recommendation from Sarah",
    "Show me notes about the marketing project",
    "What did I discuss with John last week?",
    "Find screenshots of architecture designs"
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      setTimeout(() => {
        setIsSearching(false);
      }, 2000);
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setSearchQuery("Find my meeting notes from yesterday");
    }, 3000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen">
          {/* Left Side - Vertical AboutAI
         */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 lg:p-12 shadow-2xl">
              <div className="text-center mb-8">
                <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                  Memorae <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">AI</span>
                </h1>
                <p className="text-lg text-white/80">Your intelligent memory companion</p>
              </div>

              <div className="relative h-80 overflow-y-auto [&::-webkit-scrollbar]:hidden">
                <div >
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className="h-80 flex flex-col justify-center text-center p-4"
                    >
                      <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                          {slide.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                        {slide.title}
                      </h3>
                      <p className="text-lg text-white/80 leading-relaxed max-w-md mx-auto">
                        {slide.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - iPhone Interface */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-[640px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl border-4 border-gray-800">
                <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2.5rem] relative overflow-y-auto [&::-webkit-scrollbar]:hidden">
                  {/* iPhone Notch */}
                  <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl z-20"></div>
                  
                  {/* Status Bar */}
                  <div className="absolute top-2 left-0 right-0 px-8 flex justify-between items-center z-10">
                    <span className="text-white text-sm font-semibold">9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                      <div className="text-white text-xs">Memorae</div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="pt-16 h-full flex flex-col">
                    <div className="px-6 pt-6">
                      <h2 className="text-2xl font-bold text-white mb-2">Search Memories</h2>
                      <p className="text-gray-400 text-sm">Ask Memorae anything you want to remember</p>
                    </div>

                    <div className="p-6">
                      <div className="relative">
                        <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl border border-gray-600/50 p-4">
                          <div className="flex items-center gap-3">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Ask Memorae to find..."
                              className="flex-1 bg-transparent text-white placeholder-gray-400 border-none focus:outline-none focus:ring-0 text-lg"
                            />
                            <button
                              onClick={startRecording}
                              className={`p-2 rounded-xl ${
                                isRecording 
                                  ? 'bg-red-500' 
                                  : 'bg-cyan-500/20'
                              }`}
                            >
                              <Mic className={`w-5 h-5 ${isRecording ? 'text-white' : 'text-cyan-400'}`} />
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={handleSearch}
                          disabled={!searchQuery.trim() || isSearching}
                          className={`w-full mt-4 py-4 rounded-2xl font-semibold text-lg ${
                            !searchQuery.trim() || isSearching
                              ? 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                              : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                          }`}
                        >
                          {isSearching ? (
                            <div className="flex items-center justify-center gap-2">
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Searching...
                            </div>
                          ) : (
                            'Search Memories'
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 px-6 pb-6 overflow-y-auto [&::-webkit-scrollbar]:hidden">
                      <div className="space-y-3">
                        <h3 className="text-gray-400 text-sm font-medium">Try searching for:</h3>
                        {searchExamples.map((example, index) => (
                          <button
                            key={index}
                            onClick={() => setSearchQuery(example)}
                            className="w-full text-left p-3 bg-gray-700/30 rounded-xl border border-gray-600/30"
                          >
                            <p className="text-white text-sm">{example}</p>
                          </button>
                        ))}
                      </div>

                      <div className="mt-6">
                        <h3 className="text-gray-400 text-sm font-medium mb-3">Recent</h3>
                        <div className="space-y-2">
                          {['Project notes', 'Travel plans', 'Recipe ideas'].map((item, index) => (
                            <div key={index} className="flex items-center gap-3 p-2 text-gray-300 text-sm">
                              <Clock className="w-4 h-4" />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl p-2">
                        <div className="flex justify-around">
                          {[Search, Image, Mic, MessageCircle].map((Icon, index) => (
                            <button
                              key={index}
                              className="p-3 text-gray-400"
                            >
                              <Icon className="w-5 h-5" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutAI;