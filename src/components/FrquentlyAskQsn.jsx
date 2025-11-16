import React from 'react'
import { useState } from 'react';
function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors duration-200"
      >
        <span className="text-lg font-medium text-slate-800 pr-8">
          {question}
        </span>
        <svg
          className={`w-6 h-6 text-purple-500 transform transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-8 pb-6 text-slate-600 leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}
const FrquentlyAskQsn = () => {
  return (
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 py-20 px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-600">
              Have questions? We answer them here
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {[
              {
                question: "What is Memorae and how can it help me?",
                answer: "Memorae is an intelligent reminder app that helps you remember important tasks, events, and commitments. It acts as your second brain, ensuring nothing slips through the cracks while reducing mental load and stress."
              },
              {
                question: "What types of reminders and features does Memorae offer?",
                answer: "Memorae offers various reminder types including time-based reminders, location-based alerts, recurring reminders, friend reminders to help others remember important things, and smart suggestions based on your patterns and habits."
              },
              {
                question: "Can I set recurring reminders?",
                answer: "Yes! You can set reminders to repeat daily, weekly, monthly, yearly, or create custom recurring patterns. This is perfect for regular tasks like taking medication, paying bills, or weekly meetings."
              },
              {
                question: "Does Memorae spy on me or can I sleep peacefully knowing my data is safe?",
                answer: "Your privacy is our top priority. Memorae doesn't spy on you or sell your data. All your information is encrypted and stored securely. We only use your data to provide you with better reminders - nothing more."
              },
              {
                question: "How does Memorae protect my privacy and data security?",
                answer: "We use industry-standard encryption (AES-256) for data storage and transmission. Your data is backed up securely, and we comply with GDPR and other privacy regulations. We never share or sell your personal information to third parties."
              },
              {
                question: "What advantages does Memorae offer compared to other tools?",
                answer: "Unlike other reminder apps, Memorae focuses on clarity and simplicity. We don't overwhelm you with features - instead, we provide intelligent, context-aware reminders that appear exactly when you need them and disappear when you don't."
              },
              {
                question: "Is Memorae available 24/7?",
                answer: "Yes! Memorae works around the clock to ensure you never miss important reminders. Our app runs continuously in the background and will notify you at the right time, whether it's day or night."
              },
              {
                question: "Does Memorae sync with calendars like Google Calendar?",
                answer: "Absolutely! Memorae integrates seamlessly with Google Calendar, Apple Calendar, Outlook, and other popular calendar apps. Your reminders and events stay synchronized across all your devices."
              },
              {
                question: "Are there limits to the number of reminders I can set up?",
                answer: "It depends on your plan. The Pro plan allows up to 100 active reminders, while Supernova and Lifetime plans offer unlimited reminders. You can always upgrade if you need more capacity."
              }
            ].map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-8">
            <button className="bg-slate-800 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-900 transition-all duration-200 inline-flex items-center gap-2 shadow-lg hover:shadow-xl">
              View more
              <span className="w-5 h-5 bg-white text-slate-800 rounded-full flex items-center justify-center text-lg font-bold">
                +
              </span>
            </button>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-16 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-200 transform hover:scale-105">
              Try for Free →
            </button>
          </div>
        </div>
      </div>
  )
}

export default FrquentlyAskQsn