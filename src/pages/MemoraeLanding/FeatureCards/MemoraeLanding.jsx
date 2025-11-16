import React from 'react';
import { Calendar, ListChecks, Phone } from 'lucide-react';

export default function MemoraeLanding() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span 
              className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              role="text"
              aria-label="Forgetfulness won't win twice"
            >
              Forgetfulness won't win twice.
            </span>
          </h1>
        </section>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Section - Mission */}
          <section 
            className="bg-gradient-to-br from-teal-200 to-cyan-300 rounded-3xl p-8 shadow-lg flex flex-col justify-between min-h-[500px]"
            aria-labelledby="mission-heading"
          >
            <div>
              <h2 
                id="mission-heading"
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6"
              >
                We didn't come to create another app.
              </h2>
              
              <div className="space-y-4 text-gray-800 text-lg leading-relaxed">
                <p className="font-medium">The world doesn't need more productivity tools.</p>
                <p className="font-medium">It needs fewer things in the head.</p>
                <p>Memorae doesn't download: it integrates.</p>
                <p>It doesn't demand effort: it eliminates it.</p>
              </div>
            </div>

            {/* App Integration Showcase */}
            <div className="mt-12">
              <div 
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 inline-block shadow-md mb-6"
                role="complementary"
                aria-label="Memorae integration philosophy"
              >
                <p className="text-sm font-semibold text-gray-700">Memorae</p>
                <p className="text-sm text-gray-600">We are stronger together</p>
              </div>
              
              <div 
                className="flex items-center justify-start gap-3 flex-wrap"
                role="list"
                aria-label="Integrated applications"
              >
                {/* WhatsApp */}
                <div 
                  className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center shadow-md"
                  role="listitem"
                  aria-label="WhatsApp integration"
                >
                  <div className="w-6 h-6 bg-white rounded-full" aria-hidden="true" />
                </div>
                
                {/* Messenger */}
                <div 
                  className="w-14 h-14 bg-blue-400 rounded-xl flex items-center justify-center shadow-md"
                  role="listitem"
                  aria-label="Messenger integration"
                >
                  <div className="w-5 h-5 bg-white rounded-full" aria-hidden="true" />
                </div>
                
                {/* Instagram */}
                <div 
                  className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center shadow-md"
                  role="listitem"
                  aria-label="Instagram integration"
                >
                  <div className="w-5 h-5 bg-white rounded-full" aria-hidden="true" />
                </div>
                
                {/* Calendar 1 */}
                <div 
                  className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-md relative"
                  role="listitem"
                  aria-label="Calendar integration"
                >
                  <Calendar className="w-7 h-7 text-red-500" aria-hidden="true" />
                  <span className="absolute bottom-1 text-xs font-bold text-gray-700">31</span>
                </div>
                
                {/* Notes */}
                <div 
                  className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-md"
                  role="listitem"
                  aria-label="Notes integration"
                >
                  <div className="grid grid-cols-2 gap-0.5" aria-hidden="true">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-white rounded-sm" />
                    ))}
                  </div>
                </div>
                
                {/* Calendar 2 */}
                <div 
                  className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-md relative"
                  role="listitem"
                  aria-label="Another calendar integration"
                >
                  <Calendar className="w-7 h-7 text-blue-500" aria-hidden="true" />
                  <span className="absolute bottom-1 text-xs font-bold text-gray-700">31</span>
                </div>
                
                {/* Phone */}
                <div 
                  className="w-14 h-14 bg-green-400 rounded-xl flex items-center justify-center shadow-md"
                  role="listitem"
                  aria-label="Phone integration"
                >
                  <Phone className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
              </div>
            </div>
          </section>

          {/* Right Section - Benefits */}
          <section 
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-8 shadow-lg text-white flex flex-col min-h-[500px]"
            aria-labelledby="benefits-heading"
          >
            {/* Task Preview Cards */}
            <div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
              role="region"
              aria-label="Task examples"
            >
              {/* Meeting Card */}
              <article className="bg-white rounded-lg p-4 text-gray-900 shadow-md">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-pink-500" aria-hidden="true" />
                  <span className="text-xs font-semibold text-pink-500 uppercase tracking-wide">
                    Meeting
                  </span>
                </div>
                <h3 className="font-semibold text-sm mb-2">Meeting with new client</h3>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Tuesday, 27</p>
                  <p>9:00 AM</p>
                </div>
              </article>

              {/* Tasks Card */}
              <article className="bg-white rounded-lg p-4 text-gray-900 shadow-md">
                <div className="flex items-center gap-2 mb-2">
                  <ListChecks className="w-4 h-4 text-blue-500" aria-hidden="true" />
                  <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">
                    Lists
                  </span>
                </div>
                <h3 className="font-semibold text-sm mb-2">Your pending tasks:</h3>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>• Walk Paco 🐕</p>
                  <p>• Do the grocery shopping</p>
                  <p>• Send a quote</p>
                </div>
              </article>

              {/* Reminder Card */}
              <article className="bg-white rounded-lg p-4 text-gray-900 shadow-md">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-green-500 rounded" aria-hidden="true" />
                  <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    Reminder
                  </span>
                </div>
                <h3 className="font-semibold text-sm mb-2">Call the dentist and make an appointment</h3>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Monday, 26</p>
                  <p>8:00 AM</p>
                </div>
              </article>
            </div>

            {/* Value Proposition */}
            <div className="mt-auto">
              <h2 
                id="benefits-heading"
                className="text-2xl sm:text-3xl font-bold mb-4"
              >
                We don't organize lives: we decompress them
              </h2>
              <p className="text-blue-100 mb-4 text-lg leading-relaxed">
                Chaos isn't solved with more systems, but by removing friction.
              </p>
              <p className="text-blue-50 text-base leading-relaxed">
                Memorae converts messages into tasks, audios into text, ideas into action... 
                Without you having to think twice.
              </p>
            </div>
          </section>
        </div>
      </div>
      <div className="p-8 md:p-16">
        <div className="max-w-7xl mx-auto">
          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Card 1 - Light Theme */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <div className="mb-8">
                <div className="bg-slate-100 rounded-2xl p-6 mb-6 inline-block">
                  <p className="text-slate-700 text-sm md:text-base">
                    Remember to send the report to your boss today before 4:00 PM.
                  </p>
                  <p className="text-slate-400 text-xs mt-2 text-right">17:45</p>
                </div>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Forgetfulness is our enemy
              </h2>
              
              <p className="text-slate-600 leading-relaxed mb-4">
                We don't compete with other apps. We compete with everything that escapes you. With the important things that never happen. With the mental load that exhausts you.
              </p>
              
              <p className="text-slate-600 leading-relaxed font-medium">
                We don't sell features: we sell clarity. And clarity is power.
              </p>
            </div>

            {/* Card 2 - Vibrant Theme */}
            <div className="bg-gradient-to-br from-pink-400 via-pink-500 to-purple-600 rounded-3xl shadow-xl p-8 md:p-12 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl relative overflow-hidden">
              {/* Cute Character */}
              <div className="absolute top-8 right-8 w-32 h-32">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-200 to-purple-300 rounded-full shadow-lg absolute top-0 left-0">
                    <div className="absolute top-8 left-5 w-3 h-4 bg-slate-700 rounded-full"></div>
                    <div className="absolute top-8 right-5 w-3 h-4 bg-slate-700 rounded-full"></div>
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-10 h-5 border-b-2 border-slate-700 rounded-full"></div>
                    <div className="absolute top-10 left-2 w-4 h-2 bg-pink-300 rounded-full opacity-60"></div>
                    <div className="absolute top-10 right-2 w-4 h-2 bg-pink-300 rounded-full opacity-60"></div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-purple-300 rounded-full absolute top-12 right-0 shadow-lg"></div>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">
                We are not an app. We are a change of logic.
              </h2>
              
              <p className="text-white leading-relaxed opacity-95 relative z-10">
                We don't design for you to look at it. We design for you not to even notice it. Memorae doesn't seek attention. It acts just when you need it and disappears afterwards.
              </p>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                  60k+ people
                </span>
              </h2>
              <p className="text-3xl md:text-4xl font-bold text-slate-800">
                they have forgotten to forget
              </p>
            </div>


          </div>
        </div>
      </div>

    </div>
  );
}