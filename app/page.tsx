"use client";
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Leaf, Zap, PlusCircle } from 'lucide-react';

// 1. The Carbon Calculator Engine (kg CO2 per hour)
const EMISSION_FACTORS: Record<string, number> = {
  'Streaming': 0.05,
  'Video Editing': 0.15,
  'Cloud Storage': 0.02,
  'Browsing': 0.01,
};

const PIE_COLORS: Record<string, string> = {
  'Streaming': '#a855f7', // Purple
  'Video Editing': '#ef4444', // Red
  'Cloud Storage': '#10b981', // Green
  'Browsing': '#3b82f6', // Blue
};

export default function Dashboard() {
  // 2. React State to hold our live calculator data
  const [activity, setActivity] = useState<string>('Streaming');
  const [hours, setHours] = useState<number | ''>('');
  const [totalEmissions, setTotalEmissions] = useState<number>(0);
  
  // State for the Pie Chart Categories
  const [categories, setCategories] = useState([
    { name: 'Streaming', value: 0, color: PIE_COLORS['Streaming'] }, 
    { name: 'Video Editing', value: 0, color: PIE_COLORS['Video Editing'] }, 
    { name: 'Cloud Storage', value: 0, color: PIE_COLORS['Cloud Storage'] },
    { name: 'Browsing', value: 0, color: PIE_COLORS['Browsing'] }
  ]);

  // Mock weekly data (we'll keep this static for visual purposes for now)
  const weeklyData = [
    { day: 'Mon', emissions: 1.2 }, { day: 'Tue', emissions: 1.5 },
    { day: 'Wed', emissions: 1.8 }, { day: 'Thu', emissions: 1.4 },
    { day: 'Fri', emissions: totalEmissions > 0 ? totalEmissions / 2 : 2.1 }, 
    { day: 'Sat', emissions: totalEmissions > 0 ? totalEmissions / 2 : 2.5 }, 
    { day: 'Sun', emissions: 1.9 }
  ];

  // 3. The Calculation Function
  const handleCalculate = () => {
    if (!hours || hours <= 0) return;

    // Calculate the new emission (Hours * Carbon Factor)
    const addedEmissions = Number(hours) * EMISSION_FACTORS[activity];
    
    // Update the Big Total
    setTotalEmissions(prev => Number((prev + addedEmissions).toFixed(2)));

    // Update the Pie Chart Data
    setCategories(prev => prev.map(cat => 
      cat.name === activity 
        ? { ...cat, value: Number((cat.value + addedEmissions).toFixed(2)) }
        : cat
    ));

    // Reset input
    setHours('');
  };

  // Dynamic Suggestion Logic
  let message = "Start logging your activities to see your footprint.";
  if (totalEmissions > 0 && totalEmissions < 5) message = "You're doing great! Your digital footprint is very low.";
  if (totalEmissions >= 5 && totalEmissions < 15) message = "Your footprint is growing. Try lowering your video resolution.";
  if (totalEmissions >= 15) message = "High emissions detected! Consider batching your heavy tasks or using local storage instead of cloud sync.";

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 p-6 md:p-12 font-sans">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Carbon Dashboard</h1>
        <p className="text-neutral-400 mt-1">Calculate and track your digital emissions.</p>
      </div>

      {/* CALCULATOR INPUT SECTION */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 mb-8 shadow-lg flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-neutral-400 mb-2">Digital Activity</label>
          <select 
            className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            {Object.keys(EMISSION_FACTORS).map(act => (
              <option key={act} value={act}>{act}</option>
            ))}
          </select>
        </div>
        
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-neutral-400 mb-2">Hours Spent</label>
          <input 
            type="number"
            placeholder="e.g. 2.5"
            className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
          />
        </div>

        <button 
          onClick={handleCalculate}
          className="w-full md:w-auto bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Log Activity
        </button>
      </div>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total Emissions Card */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-lg">
          <div className="flex items-center gap-3 text-neutral-400 mb-4">
            <Leaf className="w-5 h-5 text-green-400" />
            <h2 className="text-sm font-medium uppercase tracking-wider">Total Calculated</h2>
          </div>
          <div>
            <span className="text-6xl font-black">{totalEmissions}</span>
            <span className="text-xl text-neutral-400 ml-2">kg CO₂</span>
          </div>
        </div>

        {/* Dynamic AI Suggestion Card */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 md:col-span-2 shadow-lg flex items-center">
          <div className="flex gap-4">
            <div className="p-4 bg-purple-500/10 rounded-2xl h-fit flex-shrink-0">
              <Zap className="w-8 h-8 text-purple-500" />
            </div>
            <div>
              <h2 className="text-lg font-bold mb-2">System Insight</h2>
              <p className="text-neutral-300 leading-relaxed">
                {message}
              </p>
            </div>
          </div>
        </div>

        {/* Bar Chart - Daily Usage */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 md:col-span-2 shadow-lg h-80">
          <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-400 mb-6">Daily Breakdown</h2>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: '#262626'}}
                contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="emissions" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Category Breakdown */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 shadow-lg h-80 flex flex-col">
          <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-400 mb-2">Emissions by Source</h2>
          <div className="flex-1">
            {totalEmissions > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categories.filter(c => c.value > 0)} // Only show categories with data
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {categories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#171717', border: 'none', borderRadius: '8px', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-neutral-600">
                Log activity to see chart
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}