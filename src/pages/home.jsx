import React, { useState, useEffect } from "react";

// Animated background particles
const FloatingParticle = ({ delay, duration, x }) => (
  <div 
    className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-20"
    style={{
      left: `${x}%`,
      animation: `float ${duration}s ease-in-out ${delay}s infinite`,
    }}
  />
);

// Feature Card with enhanced design
const FeatureCard = ({ icon, title, description, gradient }) => (
  <div className={`group relative bg-gradient-to-br ${gradient} rounded-3xl p-8 shadow-2xl transform transition-all duration-500 hover:-translate-y-3 hover:shadow-blue-500/20 overflow-hidden`}>
    <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
    <div className="relative z-10">
      <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-2xl font-black mb-3 text-white">{title}</h3>
      <p className="text-blue-100 leading-relaxed">{description}</p>
    </div>
    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
  </div>
);

// Step Card with modern design
const StepCard = ({ step, title, description }) => (
  <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
    <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-600 to-cyan-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
    <div className="relative">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center font-black text-2xl mb-6 shadow-lg group-hover:rotate-12 transition-transform duration-300">
        {step}
      </div>
      <h3 className="text-2xl font-black mb-3 text-slate-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

// Stat Counter Component
const StatCounter = ({ end, label, suffix = "" }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [end]);
  
  return (
    <div className="text-center">
      <div className="text-5xl font-black text-white mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-blue-200 text-lg">{label}</div>
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-blue-950 text-white pt-20 pb-32 w-full">
        {/* Animated Background Elements */}
        <FloatingParticle delay={0} duration={4} x={10} />
        <FloatingParticle delay={1} duration={5} x={30} />
        <FloatingParticle delay={2} duration={4.5} x={50} />
        <FloatingParticle delay={0.5} duration={5.5} x={70} />
        <FloatingParticle delay={1.5} duration={4} x={90} />
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.1),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-20 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-900 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                Powered by AI
              </span>
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                UsedCarAI
              </span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl mb-12 text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Predict used car prices instantly and explore market trends with cutting-edge artificial intelligence
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3">
                Get Started Now
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-2xl font-bold text-lg border-2 border-white/20 hover:bg-white/20 transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <StatCounter end={50000} label="Cars Analyzed" suffix="+" />
            <StatCounter end={98} label="Accuracy Rate" suffix="%" />
            <StatCounter end={15000} label="Happy Users" suffix="+" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 md:px-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-slate-900">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to make informed decisions about used car pricing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon="🤖" 
              title="AI Price Prediction" 
              description="Advanced machine learning algorithms analyze thousands of data points to provide instant, accurate price predictions for any used car."
              gradient="from-blue-600 via-blue-700 to-indigo-800"
            />
            <FeatureCard 
              icon="📊" 
              title="Market Intelligence" 
              description="Deep insights into car segments, pricing trends, and market dynamics to help you understand true vehicle value."
              gradient="from-cyan-600 via-blue-600 to-blue-800"
            />
            <FeatureCard 
              icon="💬" 
              title="Smart Chatbot" 
              description="Conversational AI assistant that answers your questions instantly and guides you through the pricing process."
              gradient="from-indigo-600 via-purple-600 to-purple-800"
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get accurate car valuations in three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <StepCard 
              step="1" 
              title="Enter Details" 
              description="Provide basic information about your car including make, model, year, mileage, and condition. Our smart form makes it quick and easy."
            />
            <StepCard 
              step="2" 
              title="AI Analysis" 
              description="Our advanced AI processes your data against millions of market transactions to calculate a precise, data-driven valuation."
            />
            <StepCard 
              step="3" 
              title="Get Insights" 
              description="Receive comprehensive pricing analysis with market comparisons, trends, and actionable insights to guide your decision."
            />
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 px-4 md:px-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6 text-slate-900">
              Trusted by Thousands
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", role: "Car Seller", quote: "Got the exact price I was looking for! The AI prediction was spot-on." },
              { name: "James T.", role: "Dealer", quote: "This tool has transformed how we price our inventory. Highly accurate." },
              { name: "Lisa K.", role: "First-time Buyer", quote: "Made buying my first car so much easier. No more guesswork!" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500"></div>
                  <div>
                    <div className="font-bold text-slate-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 md:px-20 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-[3rem] p-16 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-white leading-tight">
                Ready to discover your car's true value?
              </h2>
              <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
                Join thousands of smart buyers and sellers who trust UsedCarAI for accurate, AI-powered car valuations
              </p>
              <button className="group bg-white text-blue-600 px-12 py-6 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all duration-300 shadow-2xl transform hover:scale-105 flex items-center gap-3 mx-auto">
                Start Your Free Prediction
                <span className="group-hover:translate-x-2 transition-transform duration-300 text-2xl">→</span>
              </button>
              <p className="text-blue-200 text-sm mt-6">No credit card required • Instant results</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;