/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Database, LayoutGrid, AlertCircle, BarChart3, ScatterChart, 
  TrendingDown, CheckCircle 
} from 'lucide-react';
import { ThemeMode } from '../types';

interface FuelMLDatasetProps {
  theme: ThemeMode;
}

export default function FuelMLDataset({ theme }: FuelMLDatasetProps) {
  const isDark = theme === 'dark';
  const subtleText = isDark ? 'text-slate-400' : 'text-slate-600';

  // Distribution Data: EPA True MPG (2000-2026)
  const epaFuelType = [
    { label: 'Regular', count: 14399, pct: 49.2, color: 'bg-emerald-500' },
    { label: 'Premium', count: 12810, pct: 43.7, color: 'bg-amber-500' },
    { label: 'Gasoline or E85', count: 1214, pct: 4.1, color: 'bg-yellow-500' },
    { label: 'Diesel', count: 473, pct: 1.6, color: 'bg-orange-500' },
    { label: 'Other', count: 299, pct: 1.0, color: 'bg-rose-500' },
  ];

  const epaCylinders = [
    { label: '4 cylinders', count: 11133, pct: 38.0, color: 'bg-emerald-500' },
    { label: '6 cylinders', count: 10592, pct: 36.2, color: 'bg-amber-500' },
    { label: '8 cylinders', count: 5920, pct: 20.2, color: 'bg-rose-500' },
    { label: 'Other (2,3,5,10,12,16 cyl)', count: 1650, pct: 5.6, color: 'bg-cyan-500' },
  ];

  const epaDriveType = [
    { label: 'Front-Wheel Drive', count: 9056, pct: 30.9, color: 'bg-emerald-500' },
    { label: 'Rear-Wheel Drive', count: 8557, pct: 29.2, color: 'bg-amber-500' },
    { label: 'All-Wheel Drive', count: 5461, pct: 18.6, color: 'bg-cyan-500' },
    { label: '4-Wheel Drive Variants', count: 6221, pct: 21.3, color: 'bg-rose-500' },
  ];

  // EPA Combined MPG values histogram points (8 to 74 MPG, centered at ~21)
  const mpgHistPoints = [2, 5, 8, 15, 28, 42, 58, 72, 85, 92, 88, 78, 62, 48, 32, 18, 10, 5, 2, 1];

  return (
    <div className="space-y-6">
      
      {/* Selector and Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/10 pb-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Database className="h-5 w-5 text-emerald-400" />
            Exploratory Data Analysis (EDA)
          </h2>
          <p className={`text-xs ${subtleText} mt-1`}>
            Analyze the structures, correlations, and frequency distributions of the datasets used to train the machine learning models.
          </p>
        </div>
      </div>

      {/* EPA DATASET DASHBOARD PANEL */}
      <div className="space-y-6">
          
          {/* Top 4 Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className={`p-4 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.015]
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider">Total Records</span>
              <div className="text-xl font-black font-mono mt-1 text-slate-100 dark:text-slate-100 text-slate-900">29,295</div>
              <p className="text-[10px] text-slate-600 mt-1">EPA vehicles (2000-2026)</p>
            </div>

            <div className={`p-4 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.015]
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider">Features</span>
              <div className="text-xl font-black font-mono mt-1 text-slate-100 dark:text-slate-100 text-slate-900 font-mono">12</div>
              <p className="text-[10px] text-slate-600 mt-1">Numerical & Categorical</p>
            </div>

            <div className={`p-4 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.015]
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider">Missing Values</span>
              <div className="text-xl font-black font-mono mt-1 text-slate-100 dark:text-slate-100 text-slate-900 font-mono">0%</div>
              <p className="text-[10px] text-slate-600 mt-1">Clean, no imputation needed</p>
            </div>

            <div className={`p-4 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.015]
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className={`text-[10px] ${subtleText} uppercase font-bold tracking-wider`}>Target Column</span>
              <div className="text-xl font-black font-mono mt-1 text-emerald-400">combined_mpg</div>
              <p className={`text-[10px] ${subtleText} mt-1`}>EPA Combined Fuel Economy</p>
            </div>

          </div>

          {/* Categorical Distribution Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Fuel Type */}
            <div className={`p-5 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className={`text-xs uppercase font-bold tracking-wider ${subtleText} block mb-4`}>Fuel Type Distribution</span>
              <div className="space-y-3">
                {epaFuelType.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="capitalize">{item.label}</span>
                      <span className={`${subtleText}`}>{item.count.toLocaleString()} ({item.pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-800/40 rounded-full h-2 overflow-hidden">
                      <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cylinders */}
            <div className={`p-5 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className={`text-xs uppercase font-bold tracking-wider ${subtleText} block mb-4`}>Cylinders Distribution</span>
              <div className="space-y-3">
                {epaCylinders.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="capitalize text-[11px]">{item.label}</span>
                      <span className="text-slate-400">{item.count.toLocaleString()} ({item.pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-800/40 rounded-full h-2 overflow-hidden">
                      <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Drive Type */}
            <div className={`p-5 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className={`text-xs uppercase font-bold tracking-wider ${subtleText} block mb-4`}>Drive Type Distribution</span>
              <div className="space-y-3">
                {epaDriveType.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="capitalize text-[11px]">{item.label}</span>
                      <span className="text-slate-400">{item.count.toLocaleString()} ({item.pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-800/40 rounded-full h-2 overflow-hidden">
                      <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* EPA Combined MPG target statistics & Histogram */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Combined MPG Statistics */}
            <div className={`p-5 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className={`text-xs uppercase font-bold tracking-wider ${subtleText} block mb-4`}>Combined MPG Statistics (Target)</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-950/20 border border-slate-800/10 rounded-lg">
                  <span className={`text-[10px] ${subtleText} font-bold block`}>Mean</span>
                  <div className="text-base font-black font-mono text-slate-100 mt-0.5">21.65 MPG</div>
                </div>
                <div className="p-3 bg-slate-950/20 border border-slate-800/10 rounded-lg">
                  <span className={`text-[10px] ${subtleText} font-bold block`}>Median</span>
                  <div className="text-base font-black font-mono text-slate-100 mt-0.5">21.00 MPG</div>
                </div>
                <div className="p-3 bg-slate-950/20 border border-slate-800/10 rounded-lg">
                  <span className={`text-[10px] ${subtleText} font-bold block`}>Std Dev</span>
                  <div className="text-base font-black font-mono text-slate-100 mt-0.5">5.91 MPG</div>
                </div>
                <div className="p-3 bg-slate-950/20 border border-slate-800/10 rounded-lg">
                  <span className={`text-[10px] ${subtleText} font-bold block`}>Min</span>
                  <div className="text-base font-black font-mono text-slate-100 mt-0.5">8.00 MPG</div>
                </div>
                <div className="p-3 bg-slate-950/20 border border-slate-800/10 rounded-lg">
                  <span className={`text-[10px] ${subtleText} font-bold block`}>Max</span>
                  <div className="text-base font-black font-mono text-emerald-400 mt-0.5">74.00 MPG</div>
                </div>
                <div className="p-3 bg-slate-950/20 border border-slate-800/10 rounded-lg">
                  <span className={`text-[10px] ${subtleText} font-bold block`}>Q1/Q3</span>
                  <div className="text-xs font-mono text-slate-300 mt-0.5">18.0 / 24.0 MPG</div>
                </div>
              </div>
            </div>

            {/* MPG Histogram distribution */}
            <div className={`p-5 rounded-2xl border lg:col-span-2 shadow-md transition-all duration-300 hover:shadow-lg
              ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
              <span className={`text-xs uppercase font-bold tracking-wider ${subtleText} block mb-2`}>Combined MPG Distribution</span>
              <p className={`text-[10px] ${subtleText} mb-4`}>Near-normal distribution centered at 21 MPG. Most vehicles between 18-24 MPG. Outliers reach 74 MPG (hybrids/electric).</p>

              {/* SVG Histogram */}
              <div className="h-[120px] w-full bg-slate-950/20 rounded-lg flex items-end p-2 gap-2 border border-slate-800/10">
                {mpgHistPoints.map((val, idx) => (
                  <div 
                    key={idx} 
                    className="flex-1 bg-cyan-500 rounded-t-sm hover:bg-cyan-400 transition-all cursor-pointer group relative"
                    style={{ height: `${val}%` }}
                  >
                    {/* Tooltip */}
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-all font-mono pointer-events-none whitespace-nowrap z-10">
                      {Math.round(8 + idx * 3.3)} MPG
                    </span>
                  </div>
                ))}
              </div>

              {/* X Scale Labels */}
              <div className={`flex justify-between px-1 text-[9px] ${subtleText} font-mono mt-2`}>
                <span>8.0 MPG</span>
                <span>17.5 MPG</span>
                <span>27.0 MPG</span>
                <span>46.0 MPG</span>
                <span>74.0 MPG</span>
              </div>
            </div>

          </div>

        </div>

    </div>
  );
}
