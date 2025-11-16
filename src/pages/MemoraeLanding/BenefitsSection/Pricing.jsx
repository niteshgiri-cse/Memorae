import React, { useState } from 'react';

const plans = [
  {
    title: 'Pro',
    price: '2.99 $',
    oldPrice: '4.99 $',
    monthlyText: 'per month',
    yearlyText: '12 months for 35.88 $ (59.92 $)',
    badge: '5 MONTHS FREE',
    buttonGradient: 'from-blue-500 to-purple-500',
    demoText: 'Pro Plan',
    borderColor: 'border-blue-500',
    isPopular: false,
  },
  {
    title: 'Supernova',
    price: '8.99 $',
    oldPrice: '14.99 $',
    monthlyText: 'per month',
    yearlyText: '12 months for 107.88 $ (180.16 $)',
    badge: '5 MONTHS FREE',
    buttonGradient: 'from-purple-500 to-pink-500',
    demoText: 'Supernova Plan',
    borderColor: 'border-transparent',
    isPopular: true,
  },
  {
    title: 'Lifetime',
    price: '199.00 $',
    oldPrice: '',
    monthlyText: '',
    yearlyText: 'Save over 900 $ in 5 years',
    badge: 'ONE-TIME PAYMENT',
    buttonGradient: 'from-yellow-500 to-orange-500',
    demoText: 'Supernova Lifetime Plan',
    borderColor: 'border-slate-700',
    isPopular: false,
  },
];

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('annual');

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 py-20 px-8 overflow-hidden">
      
      {/* Starfield Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.7 + 0.3,
              animation: `twinkle ${Math.random() * 3 + 2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Your chaos, your plan
          </h2>
          <p className="text-xl text-white opacity-90">
            Choose how you want Memorae to help you<br />don't lose your head.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-800 rounded-full p-2 flex items-center gap-2">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full transition-all duration-200 ${
                billingCycle === 'monthly' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-full transition-all duration-200 flex items-center gap-2 ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">-40%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-slate-900 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 relative ${plan.borderColor} ${plan.isPopular ? 'scale-105 hover:scale-110' : ''}`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <div className="flex justify-between items-start mb-6 mt-4">
                <h3 className="text-3xl font-bold text-white">{plan.title}</h3>
                <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full font-bold">{plan.badge}</span>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  {plan.oldPrice && <span className="text-2xl text-slate-500 line-through">{plan.oldPrice}</span>}
                  {plan.monthlyText && <span className="text-slate-400">{plan.monthlyText}</span>}
                </div>
                <p className="text-slate-400 text-sm mt-2">{plan.yearlyText}</p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-20 h-14 bg-slate-700 rounded-lg"></div>
                  <div>
                    <p className="text-sm text-slate-400">View demo of</p>
                    <p className="text-purple-400 font-semibold">{plan.demoText}</p>
                  </div>
                </div>
              </div>

              <button
                className={`w-full bg-gradient-to-r ${plan.buttonGradient} text-white py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-200`}
              >
                {plan.title === 'Lifetime' ? 'Activate Now →' : 'Try for Free →'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Pricing;
