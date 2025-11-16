import React, { useState, useRef } from "react";
import { HiChevronDown } from "react-icons/hi";
import { Link } from "react-router-dom";

const dropdownItems = [
  { label: "Unlimited reminders", href: "/unlimited-reminders" },
  { label: "Your calendars", href: "/calendars" },
  { label: "Your lists", href: "/lists" },
  { label: "Voice notes", href: "/voice-notes" },
  { label: "Image analysis", href: "/image-analysis" },
  { label: "Reminders among friends", href: "/friends-reminders" },
  { label: "Your control center", href: "/control-center" },
  { label: "Dynamic Reminder", href: "/dynamic-reminder" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex justify-center pt-8 relative z-50">
      <nav className="flex backdrop-blur-lg bg-white/10 border border-white/20 w-[720px] h-[72px] justify-center items-center p-2 shadow-2xl rounded-full">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between w-full">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
              M
            </div>
            <span className="text-2xl font-bold text-white">memorae</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6 relative z-50">
            
            {/* Superpowers Dropdown */}
            <div className="relative inline-block text-left" ref={dropdownRef}>
              {/* Trigger */}
              <div 
                className="flex items-center gap-1 cursor-pointer px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white font-medium select-none transition-all duration-300 border border-white/20"
                onClick={() => setIsOpen(!isOpen)}
              >
                Superpowers
                <HiChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </div>

              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white/100 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 z-[9999]">
                  {dropdownItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.href}
                      className="block px-4 py-3 cursor-pointer text-gray-800 font-medium transition-all duration-200 first:rounded-t-2xl last:rounded-b-2xl border-b border-white/20 last:border-b-0 hover:bg-blue-50 hover:text-blue-600"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other Navigation Links */}
            <Link 
              to="/login" 
              className="text-white font-medium hover:text-white/80 transition-all hover:-translate-y-0.5"
            >
              Dashboard
            </Link>
            <Link 
              to="/pricing" 
              className="text-white font-medium hover:text-white/80 transition-all hover:-translate-y-0.5"
            >
              Pricing
            </Link>
          </div>

          {/* CTA Button */}
          <Link 
            to="/try-free"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Try for Free
          </Link>
        </div>
      </nav>
    </div>
  );
}