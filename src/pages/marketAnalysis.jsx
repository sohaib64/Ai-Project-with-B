import React, { useState } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";

// Sample data for charts
const monthlyTrendsData = [
  { month: "Jan", sales: 450, purchases: 520, avgPrice: 1150000 },
  { month: "Feb", sales: 520, purchases: 480, avgPrice: 1180000 },
  { month: "Mar", sales: 580, purchases: 600, avgPrice: 1200000 },
  { month: "Apr", sales: 490, purchases: 530, avgPrice: 1160000 },
  { month: "May", sales: 620, purchases: 650, avgPrice: 1220000 },
  { month: "Jun", sales: 680, purchases: 700, avgPrice: 1250000 },
];

const topModelsData = [
  { name: "Honda Civic", value: 2840, color: "#3b82f6" },
  { name: "Toyota Corolla", value: 2620, color: "#06b6d4" },
  { name: "Suzuki Alto", value: 1980, color: "#8b5cf6" },
  { name: "Honda City", value: 1650, color: "#10b981" },
  { name: "Others", value: 2700, color: "#6b7280" },
];

const cityWiseData = [
  { city: "Karachi", cars: 3200, avgPrice: 1300000 },
  { city: "Lahore", cars: 2800, avgPrice: 1250000 },
  { city: "Islamabad", cars: 1900, avgPrice: 1400000 },
  { city: "Rawalpindi", cars: 1500, avgPrice: 1150000 },
  { city: "Faisalabad", cars: 1200, avgPrice: 1100000 },
  { city: "Multan", cars: 900, avgPrice: 1050000 },
];

const segmentData = [
  { segment: "Sedans", percentage: 42, count: 5200 },
  { segment: "SUVs", percentage: 28, count: 3450 },
  { segment: "Hatchbacks", percentage: 20, count: 2480 },
  { segment: "Others", percentage: 10, count: 1215 },
];

// Metric Card Component
const MetricCard = ({ icon, title, value, description, trend, trendValue }) => (
  <div className="group bg-white rounded-3xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-100">
    <div className="flex items-start justify-between mb-4">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      {trend && (
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${
          trend === "up" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
        }`}>
          {trend === "up" ? "↑" : "↓"} {trendValue}
        </span>
      )}
    </div>
    <h3 className="text-lg font-bold text-gray-600 mb-2">{title}</h3>
    <p className="text-4xl font-black text-slate-900 mb-2">{value}</p>
    <p className="text-gray-500 text-sm">{description}</p>
  </div>
);

// Chart Card Component
const ChartCard = ({ title, subtitle, children }) => (
  <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
    <div className="mb-6">
      <h3 className="text-2xl font-black text-slate-900 mb-2">{title}</h3>
      {subtitle && <p className="text-gray-600">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// Insight Card Component
const InsightCard = ({ icon, title, description, stats }) => (
  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-6 border-2 border-blue-100 hover:border-blue-300 transition-all duration-300">
    <div className="flex items-center gap-3 mb-4">
      <div className="text-4xl">{icon}</div>
      <h3 className="text-xl font-black text-slate-900">{title}</h3>
    </div>
    <p className="text-gray-700 mb-4 leading-relaxed">{description}</p>
    {stats && (
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-3">
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-blue-600">{stat.value}</p>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-xl border-2 border-blue-100">
        <p className="font-bold text-slate-900 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: <span className="font-bold">{entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const MarketAnalysisPage = () => {
  const [timeRange, setTimeRange] = useState("6months");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>

      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-950 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-900 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                Live Market Data
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              Market{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                Analysis
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
              Comprehensive insights into Pakistan's used car market trends, pricing analytics, and sales data
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="flex justify-center gap-4">
            {["1month", "3months", "6months", "1year"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                  timeRange === range
                    ? "bg-white text-blue-900 shadow-xl"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {range === "1month" ? "1M" : range === "3months" ? "3M" : range === "6months" ? "6M" : "1Y"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 pb-20">
        {/* Key Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-fade-in-up">
          <MetricCard
            icon="🚗"
            title="Total Listings"
            value="12,345"
            description="Active car listings"
            trend="up"
            trendValue="12%"
          />
          <MetricCard
            icon="💰"
            title="Avg Price"
            value="PKR 1.2M"
            description="Across all segments"
            trend="up"
            trendValue="5%"
          />
          <MetricCard
            icon="🔥"
            title="Monthly Sales"
            value="680"
            description="Cars sold this month"
            trend="up"
            trendValue="8%"
          />
          <MetricCard
            icon="⭐"
            title="Top Model"
            value="Civic"
            description="Most searched model"
            trend="up"
            trendValue="15%"
          />
        </section>

        {/* Sales & Purchase Trends */}
        <section className="mb-12 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <ChartCard
            title="Sales & Purchase Trends"
            subtitle="Monthly comparison of car sales vs purchases over the last 6 months"
          >
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={monthlyTrendsData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorSales)"
                  strokeWidth={3}
                  name="Sales"
                />
                <Area
                  type="monotone"
                  dataKey="purchases"
                  stroke="#06b6d4"
                  fillOpacity={1}
                  fill="url(#colorPurchases)"
                  strokeWidth={3}
                  name="Purchases"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>

        {/* Top Models & City-wise Analysis */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Top Models Pie Chart */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <ChartCard
              title="Top Car Models"
              subtitle="Distribution of most popular models"
            >
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={topModelsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {topModelsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 mt-6">
                {topModelsData.slice(0, 4).map((model, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: model.color }}></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{model.name}</p>
                      <p className="text-xs text-gray-600">{model.value.toLocaleString()} listings</p>
                    </div>
                  </div>
                ))}
              </div>
            </ChartCard>
          </div>

          {/* City-wise Bar Chart */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <ChartCard
              title="City-wise Analysis"
              subtitle="Number of cars listed by major cities"
            >
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={cityWiseData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="city" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="cars" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Listings" />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <p className="text-sm text-blue-900 font-semibold">
                  💡 Insight: Karachi leads with {cityWiseData[0].cars.toLocaleString()} listings, 
                  followed by Lahore with {cityWiseData[1].cars.toLocaleString()} listings
                </p>
              </div>
            </ChartCard>
          </div>
        </section>

        {/* Average Price Trends */}
        <section className="mb-12 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <ChartCard
            title="Average Price Trends"
            subtitle="Monthly average car prices across all segments"
          >
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={monthlyTrendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avgPrice"
                  stroke="#8b5cf6"
                  strokeWidth={4}
                  dot={{ fill: "#8b5cf6", r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Avg Price (PKR)"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>

        {/* Market Insights */}
        <section className="mb-12 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <h2 className="text-4xl font-black text-slate-900 mb-8 text-center">
            Market Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <InsightCard
              icon="🏙️"
              title="City-wise Trends"
              description="Karachi dominates the used car market with highest inventory and competitive pricing. Islamabad shows premium pricing trends."
              stats={[
                { label: "Highest Volume", value: "Karachi" },
                { label: "Premium Market", value: "Islamabad" },
              ]}
            />
            <InsightCard
              icon="📊"
              title="Segment Performance"
              description="Sedans remain the most popular segment at 42%, while SUVs are gaining traction with 28% market share."
              stats={[
                { label: "Top Segment", value: "Sedans" },
                { label: "Growth Leader", value: "SUVs" },
              ]}
            />
            <InsightCard
              icon="💹"
              title="Price Dynamics"
              description="Average prices increased by 5% this quarter, driven by high demand for 2018-2020 model years."
              stats={[
                { label: "Price Growth", value: "+5%" },
                { label: "Hot Year Range", value: "2018-20" },
              ]}
            />
            <InsightCard
              icon="🔥"
              title="Demand Patterns"
              description="Honda Civic leads searches with 15% increase, followed by Toyota Corolla. SUV segment shows strongest growth."
              stats={[
                { label: "Most Searched", value: "Civic" },
                { label: "Search Growth", value: "+15%" },
              ]}
            />
          </div>
        </section>

        {/* Segment Distribution */}
        <section className="mb-12 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <ChartCard
            title="Market Segment Distribution"
            subtitle="Breakdown of car types in the market"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {segmentData.map((segment, i) => (
                <div key={i} className="relative">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-100">
                    <div className="text-center mb-4">
                      <p className="text-5xl font-black text-blue-600 mb-2">{segment.percentage}%</p>
                      <p className="text-sm font-bold text-slate-900">{segment.segment}</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${segment.percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-center text-gray-600 text-sm mt-2">
                      {segment.count.toLocaleString()} cars
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </section>

        {/* Call to Action */}
        <section className="text-center animate-fade-in-up" style={{ animationDelay: "0.7s" }}>
          <div className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Ready to explore more?
              </h2>
              <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                Get detailed market reports, custom analytics, and personalized insights for your car buying or selling decisions
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all duration-300 shadow-xl transform hover:scale-105">
                  Download Full Report
                </button>
                <button className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/30 transition-all duration-300">
                  Contact Analyst
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MarketAnalysisPage;