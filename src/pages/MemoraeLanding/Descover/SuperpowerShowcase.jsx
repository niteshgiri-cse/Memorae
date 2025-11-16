import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Check,
  ArrowRight,
} from "lucide-react";

const SuperpowerShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const features = [
    {
      title: "Notes that never get lost",
      description:
        "Shopping lists, ideas, or whatever. Just say it, type it, or drop it in and your list is saved.",
      color: "from-cyan-400 to-blue-500",
      messages: [
        {
          text: "Memorae, add Stranger Things to my watch list!",
          time: "17:48",
          isUser: true,
          icon: <Check className="w-3 h-3" />,
        },
        {
          text: "Added 'Stranger Things' to your watch list.",
          time: "17:48",
        },
      ],
    },
    {
      title: "All your calendars in one chat",
      description:
        "Google, Outlook. Your appointments, events, and tasks together. You won't miss a thing, even if you try.",
      color: "from-pink-400 to-pink-600",
      messages: [
        {
          text: "Memorae, cancel all events after Thursday at 6PM.",
          time: "17:48",
          isUser: true,
          icon: <Check className="w-3 h-3" />,
        },
        {
          text: "Cancelled all your events after Thursday at 6pm.",
          time: "17:48",
        },
      ],
    },
    {
      title: "Voice notes that become tasks",
      description:
        "Your voice is enough. Memorae listens, transcribes, and organizes what you say. That easy.",
      color: "from-purple-500 to-purple-700",
      messages: [
        {
          text: "",
          time: "17:48",
          isUser: true,
          isVoice: true,
          icon: <Check className="w-3 h-3" />,
        },
        {
          text: "Created reminder: family lunch at Aunt Luisa's Sunday at 1:00 PM.",
          time: "17:48",
        },
      ],
    },
    {
      title: "Unlimited automatic reminders",
      description:
        "Unique or repeating. Weekly, monthly, with or without excuses. Scheduled or spontaneous — Memorae reminds you whenever needed!",
      color: "from-blue-400 to-indigo-600",
      messages: [
        {
          text: "Remind me to meditate tomorrow at 8AM!",
          time: "17:48",
          isUser: true,
          icon: <Check className="w-3 h-3" />,
        },
        {
          text: "I've set your reminder for tomorrow at 8:00 to meditate.",
          time: "17:48",
        },
      ],
    },
  ];

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % features.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + features.length) % features.length);

  const goToSlide = (index) => setCurrentSlide(index);

  const VoiceWave = () => (
    <div className="flex items-center gap-1">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="w-1 bg-white/60 rounded-full"
          style={{ height: `${Math.random() * 20 + 8}px` }}
        />
      ))}
    </div>
  );

  const MessageBubble = ({ message, color }) => (
    <div
      className={`max-w-[90%] rounded-2xl p-4 ${
        message.isUser
          ? `bg-gradient-to-r ${color} text-white`
          : "bg-slate-700/80 text-white"
      }`}
    >
      {message.isVoice ? (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Play className="w-4 h-4" />
          </div>
          <VoiceWave />
        </div>
      ) : (
        <p className="text-sm leading-relaxed">{message.text}</p>
      )}

      <div className="flex items-center justify-end gap-1 mt-2">
        <span className="text-xs opacity-70">{message.time}</span>
        {message.icon && <span className="opacity-70">{message.icon}</span>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Superpowers for people who can't do it all
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover how Memorae AI transforms your daily tasks with intelligent
            automation
          </p>
        </div>

        <div className="relative mb-12">
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <div className="flex gap-2">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-white scale-125"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {features.map((feature, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div className="space-y-6">
                        <div>
                          <div
                            className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}
                          >
                            <div className="w-6 h-6 bg-white rounded-full"></div>
                          </div>
                          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            {feature.title}
                          </h3>
                          <p className="text-gray-400 text-lg leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {feature.messages.map((message, msgIndex) => (
                          <div
                            key={msgIndex}
                            className={`flex ${
                              message.isUser ? "justify-end" : "justify-start"
                            }`}
                          >
                            <MessageBubble
                              message={message}
                              color={feature.color}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center space-y-6">
          <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-pink-600 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 flex items-center gap-3 mx-auto">
            Discover all the superpowers
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuperpowerShowcase;
