import React, { useState } from 'react';


const Check = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  
  const plans = [
    {
      name: "Basic",
      price: isAnnual ? "₹9,999" : "₹999",
      description: "Perfect for beginners",
      features: [
        "Access to gym floor & equipment",
        "Locker room & shower access",
        "2 group cardio classes/month",
        "Basic fitness assessment",
        "Mobile app access",
        "Community forum support"
      ],
      cta: "Get Started",
      highlighted: false
    },
    {
      name: "Pro",
      price: isAnnual ? "₹19,999" : "₹1,999",
      description: "For serious fitness goals",
      features: [
        "Everything in Basic",
        "Unlimited cardio & group classes",
        "4 personal trainer sessions/month",
        "Custom workout plan",
        "Nutrition & diet guidance",
        "Priority equipment access"
      ],
      cta: "Upgrade to Pro",
      highlighted: true
    },
    {
      name: "Elite",
      price: isAnnual ? "₹34,999" : "₹3,499",
      description: "The ultimate gym experience",
      features: [
        "Everything in Pro",
        "Unlimited personal trainer sessions",
        "Custom meal plan by dietitian",
        "24/7 gym access",
        "Dedicated personal locker",
        "Monthly body composition analysis"
      ],
      cta: "Go Elite",
      highlighted: false
    }
  ];

  return (
    <div id="pricing" className="bg-black py-16 mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
            Plans and Pricing
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Commit to your fitness journey and save when you pay yearly.
          </p>

          <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full p-1 backdrop-blur-sm">
            <button
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${!isAnnual
                  ? 'bg-white/10 text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
                }`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${isAnnual
                  ? 'bg-white/10 text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
                }`}
              onClick={() => setIsAnnual(true)}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border ${plan.highlighted
                  ? 'border-orange-500/50 bg-white/[0.02] scale-105 shadow-[0_0_30px_rgba(249,115,22,0.15)] z-10'
                  : 'border-white/10 bg-transparent hover:border-white/20'
                } p-8 transition-all duration-300 backdrop-blur-sm`}
            >
              {plan.highlighted && (
                <>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <div className="relative">
                      <div className="absolute inset-0 bg-orange-500/50 rounded-full blur-[4px]" />
                      <div className="relative px-5 py-1.5 bg-black/80 backdrop-blur-md rounded-full border border-orange-500/50">
                        <div className="flex items-center gap-2">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                          <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Most Popular</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-sm text-white/50 font-medium">
                      /{isAnnual ? 'year' : 'month'}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-white/60 mt-4 h-10">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80 leading-snug">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-4">
                <a
                  href={`https://wa.me/919037008214?text=${encodeURIComponent(`Hi, I am interested in the ${plan.name} package (${isAnnual ? 'Annual' : 'Monthly'} - ${plan.price}).`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center w-full py-3.5 px-4 rounded-xl text-sm font-bold transition-all duration-300 ${plan.highlighted
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02]'
                      : 'border border-white/20 text-white hover:bg-white/5'
                    }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
