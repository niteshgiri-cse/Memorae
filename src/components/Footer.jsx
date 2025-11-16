import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16 px-8 relative overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-0 left-1/3 w-64 h-64 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full blur-3xl opacity-20"></div>

        {/* Cute Character - Bottom Right */}
        <div className="absolute bottom-8 right-1/3 w-48 h-48 hidden lg:block">
          <div className="relative">
            <div className="w-40 h-40 bg-gradient-to-br from-pink-300 via-purple-300 to-blue-400 rounded-full shadow-2xl relative">
              {/* Eyes */}
              <div className="absolute top-14 left-10 w-8 h-10 bg-slate-800 rounded-full">
                <div className="absolute top-2 left-2 w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div className="absolute top-14 right-10 w-8 h-10 bg-slate-800 rounded-full">
                <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full"></div>
              </div>
              {/* Smile */}
              <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-16 h-8 border-b-4 border-slate-800 rounded-full"></div>
              {/* Blush */}
              <div className="absolute top-20 left-4 w-6 h-3 bg-pink-400 rounded-full opacity-70"></div>
              <div className="absolute top-20 right-4 w-6 h-3 bg-pink-400 rounded-full opacity-70"></div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Brand Message */}
            <div>
              <h3 className="text-3xl font-bold mb-4">memorae</h3>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                You just live.<br />
                Memorae remembers for you.
              </h2>
              <p className="text-slate-400 text-lg">
                Your to-do list asked us for help. Here we are.
              </p>
            </div>

            {/* Right Side - Social Links */}
            <div className="flex justify-end items-center gap-6">
              <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-all duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-all duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
              <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-all duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-all duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Bottom Links */}
          <div className="mt-16 pt-8 border-t border-slate-800 flex flex-wrap justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2024 Genera Capital SLU. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#" className="text-slate-400 hover:text-white text-sm border-b border-slate-400 hover:border-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm border-b border-slate-400 hover:border-white transition-colors duration-200">
                Terms and Conditions
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm border-b border-slate-400 hover:border-white transition-colors duration-200">
                Cookie Settings
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm border-b border-slate-400 hover:border-white transition-colors duration-200">
                Legal Notice
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm border-b border-slate-400 hover:border-white transition-colors duration-200">
                Communication Channels
              </a>
            </div>
          </div>
        </div>
      </footer>
  )
}

export default Footer