import { useState } from 'react';
import { Search, Menu, X, TrendingUp, DollarSign, Home } from 'lucide-react';

const cars = [
  "Toyota Corolla", "Toyota Yaris", "Toyota Fortuner", "Toyota Hilux Revo",
  "Toyota Prado", "Toyota Land Cruiser", "Toyota Aqua", "Toyota Prius",
  "Honda Civic", "Honda City", "Honda BR-V", "Honda HR-V",
  "Suzuki Alto", "Suzuki Cultus", "Suzuki Swift", "Suzuki WagonR",
  "Suzuki Bolan", "Suzuki Ravi", "Suzuki Jimny",
  "Kia Sportage", "Kia Picanto", "Kia Sorento", "Kia Stonic",
  "Hyundai Tucson", "Hyundai Elantra", "Hyundai Sonata", "Hyundai Santa Fe",
  "MG HS", "MG ZS", "MG 5",
  "Changan Alsvin", "Changan Oshan X7", "Changan Uni-T", "Changan Karvaan",
  "Proton Saga", "Proton X70",
  "Haval Jolion", "Haval H6",
  "BAIC BJ40", "BAIC Senova",
  "Nissan Dayz", "Mitsubishi EK Wagon", "Daihatsu Mira", "Daihatsu Move",
  "Toyota Vitz", "Toyota Belta", "Toyota Passo"
];

export default function Navbar({ setCurrentPage }) {
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  // Nayi State: Ye track karegi ke abhi user kis page par hai
  const [activeTab, setActiveTab] = useState('home');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    setSuggestions(cars.filter(car => car.toLowerCase().includes(value.toLowerCase())));
  };

  const handleSelectCar = (car) => {
    setSearch(car);
    setSuggestions([]);
  };

  // Naya Function: Ye click hone par page bhi badlega aur color bhi
  const handleNavClick = (pageName) => {
    setActiveTab(pageName);   // Button ka color change karega
    setCurrentPage(pageName); // Page ka content change karega
    setIsMenuOpen(false);     // Mobile menu band karega (agar khula ho)
  };

  // Styling Logic
  const getNavLinkStyles = (pageName) => {
    const baseStyles = "flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-300 border";
    
    // Check karein agar yehi wala tab active hai
    if (activeTab === pageName) {
      // Active Style: Blue Border + Glow + Background Tint
      return `${baseStyles} bg-blue-600/20 text-white border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.4)] scale-105`;
    }
    
    // Inactive Style
    return `${baseStyles} border-transparent text-gray-400 hover:text-white hover:bg-white/10`;
  };

  const getMobileNavLinkStyles = (pageName) => {
    const baseStyles = "flex items-center space-x-3 px-4 py-3 rounded-xl border transition-all duration-300 group w-full";
    
    if (activeTab === pageName) {
       return `${baseStyles} bg-blue-600/20 border-blue-400 text-white`;
    }
    
    return `${baseStyles} bg-white/5 border-white/10 text-gray-300 hover:bg-white/10`;
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-gradient-to-r from-slate-900/95 via-blue-900/95 to-slate-900/95 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-blue-500 to-cyan-400 p-2.5 rounded-xl transform group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div>
              <div className="font-black text-2xl bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent">
                UsedCarAI
              </div>
              <div className="text-xs text-blue-300 font-medium -mt-1">Smart Pricing</div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-2">
            
            <button 
              className={getNavLinkStyles('home')} 
              onClick={() => handleNavClick('home')}
            >
              <Home className={`w-4 h-4 ${activeTab === 'home' ? 'text-blue-400' : ''}`} />
              <span className="font-medium">Home</span>
            </button>
            
            <button 
              className={getNavLinkStyles('predict-price')} 
              onClick={() => handleNavClick('predict-price')}
            >
              <DollarSign className={`w-4 h-4 ${activeTab === 'predict-price' ? 'text-blue-400' : ''}`} />
              <span className="font-medium">Predict Price</span>
            </button>
            
            <button 
              className={getNavLinkStyles('market-analysis')} 
              onClick={() => handleNavClick('market-analysis')}
            >
              <TrendingUp className={`w-4 h-4 ${activeTab === 'market-analysis' ? 'text-blue-400' : ''}`} />
              <span className="font-medium">Market Analysis</span>
            </button>

          </div>

          {/* Search Bar */}
          <div className="hidden md:block relative w-80">
            <div className={`relative transition-all duration-300 ${isFocused ? 'scale-105' : ''}`}>
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${isFocused ? 'text-blue-400' : 'text-gray-400'}`} />
              <input
                type="text"
                placeholder="Search your dream car..."
                value={search}
                onChange={handleSearchChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                className={`w-full pl-11 pr-4 py-3 bg-white/5 border rounded-2xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 ${isFocused ? 'border-blue-400 bg-white/10 shadow-lg shadow-blue-500/20' : 'border-white/10'}`}
              />
            </div>
            
            {search && suggestions.length > 0 && (
              <div className="absolute mt-2 w-full bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                {suggestions.map((car, index) => (
                  <div key={index} onClick={() => handleSelectCar(car)} className="px-4 py-3 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-cyan-600/20 cursor-pointer transition-all duration-200 border-b border-white/5 last:border-0 group">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                      </div>
                      <span className="text-white font-medium group-hover:text-blue-300 transition-colors">{car}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
            {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-in slide-in-from-top duration-300">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search car..."
                value={search}
                onChange={handleSearchChange}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
              {search && suggestions.length > 0 && (
                <div className="absolute mt-2 w-full bg-slate-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
                  {suggestions.map((car, index) => (
                    <div key={index} onClick={() => handleSelectCar(car)} className="px-4 py-3 hover:bg-blue-600/20 cursor-pointer text-white border-b border-white/5 last:border-0">{car}</div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <button 
                className={getMobileNavLinkStyles('home')} 
                onClick={() => handleNavClick('home')}
              >
                <Home className={`w-5 h-5 ${activeTab === 'home' ? 'text-blue-400' : 'text-gray-400'}`} />
                <span className="font-medium">Home</span>
              </button>

              <button 
                className={getMobileNavLinkStyles('predict-price')}
                onClick={() => handleNavClick('predict-price')}
              >
                <DollarSign className={`w-5 h-5 ${activeTab === 'predict-price' ? 'text-blue-400' : 'text-gray-400'}`} />
                <span className="font-medium">Predict Price</span>
              </button>

              <button 
                className={getMobileNavLinkStyles('market-analysis')}
                onClick={() => handleNavClick('market-analysis')}
              >
                <TrendingUp className={`w-5 h-5 ${activeTab === 'market-analysis' ? 'text-blue-400' : 'text-gray-400'}`} />
                <span className="font-medium">Market Analysis</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}