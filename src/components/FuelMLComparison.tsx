/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  BarChart, AlertCircle, HelpCircle, TrendingUp, CheckCircle, Info 
} from 'lucide-react';
import { ThemeMode, ModelMetric } from '../types';

interface FuelMLComparisonProps {
  theme: ThemeMode;
}

const COMPARISON_DATA: ModelMetric[] = [
  {
    name: "Random Forest Regressor",
    rmse: 42381,
    r2: 0.847,
    mae: 28540,
    trainTime: "2.4s",
    badge: "Best Accuracy",
    description: "An ensemble of decision trees. It reduces overfitting by averaging predictions across trees, accurately capturing non-linear relationships in engine parameters."
  },
  {
    name: "Linear Regression",
    rmse: 61207,
    r2: 0.695,
    mae: 44322,
    trainTime: "0.1s",
    badge: "Fast Baseline",
    description: "A standard linear baseline algorithm that fits a linear multi-dimensional plane. It provides high interpretability and instant inference."
  }
];

export default function FuelMLComparison({ theme }: FuelMLComparisonProps) {
  const isDark = theme === 'dark';
  const [selectedModel, setSelectedModel] = useState<ModelMetric | null>(COMPARISON_DATA[0]);

  // Color helper for R2 values
  const getR2ColorClass = (r2: number) => {
    if (r2 >= 0.8) return 'text-emerald-500 font-semibold';
    if (r2 >= 0.7) return 'text-amber-500 font-semibold';
    return 'text-red-500 font-semibold';
  };

  return (
    <div className="space-y-6">
      
      {/* Title block */}
      <div>
        <h2 className={`text-xl font-bold flex items-center gap-2 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          <BarChart className="h-5 w-5 text-emerald-500" />
          Model Comparison Workspace
        </h2>
        <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Performance benchmark comparison of <strong>Random Forest Regressor</strong> vs. <strong>Linear Regression</strong>.
        </p>
      </div>

      {/* Metric Definitions Header Card */}
      <div className={`p-5 rounded-2xl border grid grid-cols-1 md:grid-cols-2 gap-4 shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
        <div>
          <h3 className={`text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            <Info className="h-4 w-4 text-emerald-500" />
            Core Regression Metrics Explained
          </h3>
          <div className={`space-y-2.5 text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <p>
              <strong className={isDark ? 'text-slate-200' : 'text-slate-900'}>RMSE</strong> (Root Mean Squared Error): Standard deviation of prediction residuals. Heavily penalizes large outliers. <strong>Lower is better</strong>.
            </p>
            <p>
              <strong className={isDark ? 'text-slate-200' : 'text-slate-900'}>MAE</strong> (Mean Absolute Error): Average absolute difference between predicted and actual values. <strong>Lower is better</strong>.
            </p>
          </div>
        </div>

        <div className={`md:border-l md:pl-4 ${isDark ? 'border-slate-800/40' : 'border-slate-200'}`}>
          <h3 className={`text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            <TrendingUp className="h-4 w-4 text-cyan-500" />
            Coefficient & Speed Indicators
          </h3>
          <div className={`space-y-2.5 text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <p>
              <strong className="text-cyan-500">R² Score</strong> (Coefficient of Determination): Proportion of variance explained by input features. 1.0 indicates a perfect fit. <strong>Higher is better</strong>.
            </p>
            <p>
              <strong className={isDark ? 'text-slate-200' : 'text-slate-900'}>Training Time</strong>: Execution duration for model fitting.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Grid table and interactive bar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Table of Metrics */}
        <div className={`rounded-2xl border shadow-md lg:col-span-2 overflow-hidden transition-all duration-300 hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
          <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-slate-800/20 bg-slate-950/20' : 'border-slate-200 bg-slate-50'}`}>
            <span className={`text-xs uppercase font-bold tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Model Benchmark Data</span>
            <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Click a row to inspect metrics</span>
          </div>

          <div className="overflow-x-auto">
            <table className={`w-full text-xs text-left ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
              <thead className={`text-[10px] uppercase font-bold tracking-wider border-b ${isDark ? 'bg-slate-950/20 text-slate-400 border-slate-800/20' : 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                <tr>
                  <th scope="col" className="px-4 py-3">Model Name</th>
                  <th scope="col" className="px-4 py-3">RMSE</th>
                  <th scope="col" className="px-4 py-3 text-center">R² Score</th>
                  <th scope="col" className="px-4 py-3 text-right">MAE</th>
                  <th scope="col" className="px-4 py-3 text-right">Train Time</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_DATA.map((row, idx) => (
                  <tr 
                    id={`model-row-${idx}`}
                    key={idx}
                    onClick={() => setSelectedModel(row)}
                    className={`border-b cursor-pointer transition-all duration-150
                      ${isDark ? 'border-slate-800/20' : 'border-slate-100'}
                      ${selectedModel?.name === row.name 
                        ? (isDark ? 'bg-emerald-500/10 text-emerald-300' : 'bg-emerald-50 text-emerald-900 font-semibold')
                        : (isDark ? 'hover:bg-slate-800/40 text-slate-300' : 'hover:bg-slate-50 text-slate-700')
                      }`}
                  >
                    <td className="px-4 py-3.5 flex items-center gap-2">
                      <span className="font-semibold">{row.name}</span>
                      {row.badge && (
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase
                          ${row.badge.includes('Best') 
                            ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30' 
                            : 'bg-cyan-500/20 text-cyan-600 border border-cyan-500/30'
                          }`}
                        >
                          {row.badge}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-mono">{row.rmse.toLocaleString()}</td>
                    <td className={`px-4 py-3.5 text-center font-mono ${getR2ColorClass(row.r2)}`}>
                      {row.r2.toFixed(3)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono">{row.mae.toLocaleString()}</td>
                    <td className={`px-4 py-3.5 text-right font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{row.trainTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Model Details card */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between shadow-md transition-all duration-300 hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
          {selectedModel ? (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm text-emerald-500">{selectedModel.name}</h4>
                  <span className={`text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Algorithm Characteristics</span>
                </div>
                {selectedModel.badge && (
                  <span className="bg-emerald-500/20 text-emerald-500 px-2 py-0.5 rounded text-[9px] font-black uppercase">
                    {selectedModel.badge}
                  </span>
                )}
              </div>

              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {selectedModel.description}
              </p>

              <div className={`p-3 rounded-lg text-xs space-y-2 border
                ${isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
                <div className="flex justify-between font-mono">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>RMSE Value:</span>
                  <span className="font-bold">{selectedModel.rmse.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>MAE Average:</span>
                  <span className="font-bold">{selectedModel.mae.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>R² Predictability:</span>
                  <span className="font-bold text-emerald-500">{selectedModel.r2.toFixed(3)}</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>Computation Time:</span>
                  <span className="font-bold text-cyan-500">{selectedModel.trainTime}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-slate-500 py-10">
              <HelpCircle className="h-8 w-8 mx-auto text-slate-400 mb-2" />
              <p className="text-xs">Select any algorithm to analyze</p>
            </div>
          )}
        </div>

      </div>

      {/* SVG Horizontal Bar Chart: R2 comparison */}
      <div className={`p-5 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200 shadow-slate-200/40'}`}>
        <h3 className={`text-xs uppercase font-bold tracking-wider mb-4 flex items-center gap-1.5 ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
          <TrendingUp className="h-4 w-4 text-emerald-500" />
          R² Score Visual Comparison Chart
        </h3>

        {/* SVG Drawing */}
        <div className={`w-full h-auto p-3 rounded-xl border ${isDark ? 'bg-slate-950/20 border-slate-800/20' : 'bg-slate-50 border-slate-200'}`}>
          <svg viewBox="0 0 600 120" className="w-full h-full overflow-visible">
            {COMPARISON_DATA.map((row, idx) => {
              const barHeight = 22;
              const ySpacing = 40;
              const y = 15 + idx * ySpacing;
              
              const maxBarWidth = 410;
              const barWidth = row.r2 * maxBarWidth;

              const isSelected = selectedModel?.name === row.name;

              return (
                <g key={idx}>
                  {/* Model Name */}
                  <text 
                    x="135" 
                    y={y + 15} 
                    fill={isSelected ? '#10b981' : (isDark ? '#e2e8f0' : '#1e293b')} 
                    fontSize="11" 
                    fontWeight={isSelected ? 'bold' : '600'}
                    textAnchor="end"
                  >
                    {row.name}
                  </text>

                  {/* Base track */}
                  <rect 
                    x="150" 
                    y={y} 
                    width={maxBarWidth} 
                    height={barHeight} 
                    rx="4" 
                    fill={isDark ? '#1e293b' : '#e2e8f0'} 
                  />

                  {/* Filled bar */}
                  <rect 
                    id={`bar-fill-${idx}`}
                    x="150" 
                    y={y} 
                    width={barWidth} 
                    height={barHeight} 
                    rx="4" 
                    fill={isSelected ? '#10b981' : (idx === 0 ? '#10b981' : '#0284c7')} 
                    className="transition-all duration-500"
                    opacity="0.9"
                  />

                  {/* Numerical Value Label */}
                  <text 
                    x={150 + barWidth + 10} 
                    y={y + 15} 
                    fill={isSelected ? '#10b981' : (isDark ? '#cbd5e1' : '#0f172a')} 
                    fontSize="11" 
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {row.r2.toFixed(3)}
                  </text>
                </g>
              );
            })}

            {/* Scale Line indicators at bottom */}
            <g>
              <line x1="150" y1="100" x2="560" y2="100" stroke={isDark ? "#475569" : "#cbd5e1"} strokeWidth="1" />
              {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val, idx) => {
                const x = 150 + val * 410;
                return (
                  <g key={idx}>
                    <line x1={x} y1="100" x2={x} y2="105" stroke={isDark ? "#475569" : "#cbd5e1"} strokeWidth="1" />
                    <text x={x} y="116" fill={isDark ? "#94a3b8" : "#64748b"} fontSize="9" fontFamily="monospace" textAnchor="middle">
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>

    </div>
  );
}
