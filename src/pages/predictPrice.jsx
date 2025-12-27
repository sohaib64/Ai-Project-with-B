import React, { useState, useEffect, useRef } from "react";
import FloatingChatButton from "../components/FloatingChatButton";

// Predefined Make → Model data
const carData = {
    Toyota: ["Corolla", "Yaris", "Fortuner", "Hilux Revo", "Aqua", "Prius", "Vitz", "Passo"],
    Honda: ["Civic", "City", "BR-V", "HR-V"],
    Suzuki: ["Alto", "Cultus", "Swift", "WagonR", "Bolan", "Ravi", "Jimny"],
    Kia: ["Sportage", "Picanto", "Sorento", "Stonic"],
    Hyundai: ["Tucson", "Elantra", "Sonata", "Santa Fe"],
    MG: ["HS", "ZS", "MG5"],
    Changan: ["Alsvin", "Oshan X7", "Uni-T", "Karvaan"],
    Proton: ["Saga", "X70"],
    Haval: ["Jolion", "H6"],
    BAIC: ["BJ40", "Senova"]
};

// Input Field Component
const InputField = ({ label, icon, ...props }) => (
    <label className="block mb-6 relative">
        <span className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-lg">
            <span className="text-2xl">{icon}</span>
            {label}
        </span>
        <input
            {...props}
            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg hover:border-gray-300"
        />
    </label>
);

// Select Field Component
const SelectField = ({ label, icon, children, ...props }) => (
    <label className="block mb-6">
        <span className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-lg">
            <span className="text-2xl">{icon}</span>
            {label}
        </span>
        <select
            {...props}
            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg hover:border-gray-300 bg-white cursor-pointer"
        >
            {children}
        </select>
    </label>
);

// Feature Badge Component
const FeatureBadge = ({ icon, text }) => (
    <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
        <span>{icon}</span>
        <span>{text}</span>
    </div>
);

// Loading Animation
const LoadingSpinner = () => (
    <div className="flex items-center justify-center">
        <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
    </div>
);

const PredictPricePage = () => {
    const [carDetails, setCarDetails] = useState({
        make: "",
        model: "",
        year: "",
        mileage: "",
        condition: "",
    });

    const [predictedPrice, setPredictedPrice] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showResult, setShowResult] = useState(false);

    const [makeSuggestions, setMakeSuggestions] = useState([]);
    const [modelSuggestions, setModelSuggestions] = useState([]);

    const makeRef = useRef(null);
    const modelRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCarDetails({ ...carDetails, [name]: value });

        // Update suggestions for make
        if (name === "make") {
            const filtered = Object.keys(carData).filter((make) =>
                make.toLowerCase().includes(value.toLowerCase())
            );
            setMakeSuggestions(filtered);
            setModelSuggestions([]);
            setCarDetails({ ...carDetails, make: value, model: "" });
        }

        // Update suggestions for model
        if (name === "model") {
            const models = carData[carDetails.make] || [];
            const filteredModels = models.filter((model) =>
                model.toLowerCase().includes(value.toLowerCase())
            );
            setModelSuggestions(filteredModels);
        }
    };

    const handlePredict = () => {
        setIsLoading(true);
        setShowResult(false);

        setTimeout(() => {
            const dummyPrice = Math.floor(Math.random() * 1000000) + 50000;
            setPredictedPrice(dummyPrice);
            setIsLoading(false);
            setShowResult(true);
        }, 2000);
    };

    const isFormValid = () => Object.values(carDetails).every((value) => value !== "");

    const priceRange = predictedPrice
        ? { low: Math.floor(predictedPrice * 0.95), high: Math.floor(predictedPrice * 1.05) }
        : null;

    // Hide suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (makeRef.current && !makeRef.current.contains(e.target)) setMakeSuggestions([]);
            if (modelRef.current && !modelRef.current.contains(e.target)) setModelSuggestions([]);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
            <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }
        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }
      `}</style>

            {/* Header Section */}
            <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-950 text-white py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block mb-4">
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-900 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                            AI-Powered Prediction
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                        Predict Your{" "}
                        <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                            Car Price
                        </span>
                    </h1>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Get instant, accurate price predictions powered by advanced machine learning algorithms
                    </p>

                    {/* Feature Badges */}
                    <div className="flex flex-wrap justify-center gap-4">
                        <FeatureBadge icon="⚡" text="Instant Results" />
                        <FeatureBadge icon="🎯" text="98% Accurate" />
                        <FeatureBadge icon="🔒" text="100% Free" />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-4 -mt-8 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white shadow-2xl rounded-3xl p-8 md:p-10 animate-slide-up">
                            <div className="mb-8">
                                <h2 className="text-3xl font-black text-slate-900 mb-2">
                                    Enter Vehicle Details
                                </h2>
                                <p className="text-gray-600">
                                    Fill in the information below to get your price prediction
                                </p>
                            </div>

                            {/* Form Fields */}
                            <div className="space-y-2">
                                {/* Make Input with Autocomplete */}
                                <div ref={makeRef} className="relative">
                                    <InputField
                                        label="Car Make"
                                        icon="🚗"
                                        type="text"
                                        name="make"
                                        value={carDetails.make}
                                        onChange={handleChange}
                                        placeholder="Toyota, Honda, Suzuki..."
                                        autoComplete="off"
                                    />
                                    {makeSuggestions.length > 0 && (
                                        <div className="absolute z-20 bg-white border-2 border-blue-200 rounded-2xl mt-1 w-full max-h-60 overflow-auto shadow-2xl">
                                            {makeSuggestions.map((make) => (
                                                <div
                                                    key={make}
                                                    className="px-6 py-3 cursor-pointer hover:bg-blue-50 transition-colors duration-200 font-medium text-slate-700 first:rounded-t-2xl last:rounded-b-2xl"
                                                    onClick={() => {
                                                        setCarDetails({ ...carDetails, make, model: "" });
                                                        setMakeSuggestions([]);
                                                        setModelSuggestions([]);
                                                    }}
                                                >
                                                    🚗 {make}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Model Input with Autocomplete */}
                                <div ref={modelRef} className="relative">
                                    <InputField
                                        label="Car Model"
                                        icon="🏷️"
                                        type="text"
                                        name="model"
                                        value={carDetails.model}
                                        onChange={handleChange}
                                        placeholder={carDetails.make ? "Corolla, City, Alto..." : "Select a make first"}
                                        autoComplete="off"
                                        disabled={!carDetails.make}
                                    />

                                    {modelSuggestions.length > 0 && (
                                        <div className="absolute z-20 bg-white border-2 border-blue-200 rounded-2xl mt-1 w-full max-h-60 overflow-auto shadow-2xl">
                                            {modelSuggestions.map((model) => (
                                                <div
                                                    key={model}
                                                    className="px-6 py-3 cursor-pointer hover:bg-blue-50 transition-colors duration-200 font-medium text-slate-700 first:rounded-t-2xl last:rounded-b-2xl"
                                                    onClick={() => {
                                                        setCarDetails({ ...carDetails, model });
                                                        setModelSuggestions([]);
                                                    }}
                                                >
                                                    🏷️ {model}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <InputField
                                    label="Year"
                                    icon="📅"
                                    type="number"
                                    name="year"
                                    value={carDetails.year}
                                    onChange={handleChange}
                                    placeholder="e.g. 2020"
                                    min="1990"
                                    max={new Date().getFullYear() + 1}
                                />

                                <InputField
                                    label="Mileage (km)"
                                    icon="🛣️"
                                    type="number"
                                    name="mileage"
                                    value={carDetails.mileage}
                                    onChange={handleChange}
                                    placeholder="e.g. 50000"
                                    min="0"
                                />

                                <SelectField
                                    label="Condition"
                                    icon="⭐"
                                    name="condition"
                                    value={carDetails.condition}
                                    onChange={handleChange}
                                >
                                    <option value="">Select condition</option>
                                    <option value="Excellent">Excellent - Like new</option>
                                    <option value="Good">Good - Minor wear</option>
                                    <option value="Fair">Fair - Some issues</option>
                                    <option value="Poor">Poor - Needs work</option>
                                </SelectField>
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handlePredict}
                                disabled={!isFormValid() || isLoading}
                                className={`w-full py-5 rounded-2xl font-black text-xl transition-all duration-300 shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 ${isFormValid() && !isLoading
                                        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-2xl hover:shadow-blue-500/50"
                                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <LoadingSpinner />
                                        <span>Analyzing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>🤖</span>
                                        <span>Predict Price with AI</span>
                                    </>
                                )}
                            </button>

                            {/* Helper Text */}
                            {!isFormValid() && (
                                <p className="text-center text-gray-500 text-sm mt-4">
                                    Please fill in all fields to get your prediction
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Info Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* How It Works Card */}
                        <div className="bg-white rounded-3xl p-6 shadow-xl animate-slide-up" style={{ animationDelay: "0.1s" }}>
                            <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                                <span>💡</span>
                                How It Works
                            </h3>
                            <div className="space-y-3">
                                <div className="flex gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm">
                                        1
                                    </div>
                                    <p className="text-gray-700 text-sm">Enter your vehicle details accurately</p>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm">
                                        2
                                    </div>
                                    <p className="text-gray-700 text-sm">AI analyzes market data instantly</p>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm">
                                        3
                                    </div>
                                    <p className="text-gray-700 text-sm">Get accurate price prediction</p>
                                </div>
                            </div>
                        </div>

                        {/* Tips Card */}
                        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-6 shadow-xl text-white animate-slide-up" style={{ animationDelay: "0.2s" }}>
                            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                                <span>💎</span>
                                Pro Tips
                            </h3>
                            <ul className="space-y-2 text-sm text-blue-50">
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-300">✓</span>
                                    <span>Be honest about condition for accurate results</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-300">✓</span>
                                    <span>Include exact mileage for better precision</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-300">✓</span>
                                    <span>Check multiple similar models</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Result Section */}
                {showResult && predictedPrice && (
                    <div className="mt-8 animate-scale-in">
                        <div className="bg-gradient-to-br from-green-500 via-emerald-600 to-teal-600 rounded-3xl p-8 md:p-12 shadow-2xl text-white overflow-hidden relative">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white,transparent_50%)]"></div>
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,white,transparent_50%)]"></div>
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center justify-center gap-3 mb-6">
                                    <span className="text-5xl">🎉</span>
                                    <h3 className="text-3xl font-black">Prediction Complete!</h3>
                                </div>

                                {/* Main Price */}
                                <div className="text-center mb-8">
                                    <p className="text-green-100 text-lg mb-2">Estimated Market Value</p>
                                    <div className="text-6xl md:text-7xl font-black mb-2">
                                        PKR {predictedPrice.toLocaleString()}
                                    </div>
                                    <p className="text-green-100 text-sm">
                                        Based on current market analysis
                                    </p>
                                </div>

                                {/* Price Range */}
                                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6">
                                    <p className="text-center text-green-100 mb-4 font-semibold">
                                        Expected Price Range
                                    </p>
                                    <div className="flex justify-between items-center gap-4">
                                        <div className="text-center flex-1">
                                            <p className="text-green-100 text-sm mb-1">Low</p>
                                            <p className="text-2xl font-bold">
                                                PKR {priceRange.low.toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="text-green-100 text-3xl">↔</div>
                                        <div className="text-center flex-1">
                                            <p className="text-green-100 text-sm mb-1">High</p>
                                            <p className="text-2xl font-bold">
                                                PKR {priceRange.high.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button
                                        onClick={() => {
                                            setShowResult(false);
                                            setPredictedPrice(null);
                                            setCarDetails({
                                                make: "",
                                                model: "",
                                                year: "",
                                                mileage: "",
                                                condition: "",
                                            });
                                        }}
                                        className="flex-1 bg-white backdrop-blur-sm border-2 border-white text-emerald-600 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-300"
                                    >
                                        New Prediction
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* FLOATING CHATBOT - Only on this page */}
            <FloatingChatButton />
        </div>
    );
};

export default PredictPricePage;