/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  BookOpen, Target, Database, Cpu, BarChart3, Gauge, 
  AlertTriangle, Rocket, CheckCircle2, ShieldCheck, Sparkles 
} from 'lucide-react';
import { ThemeMode } from '../types';

interface FuelMLAboutProps {
  theme: ThemeMode;
}

export default function FuelMLAbout({ theme }: FuelMLAboutProps) {
  const isDark = theme === 'dark';

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      
      {/* Title Header */}
      <div className="space-y-2 border-b border-slate-800/20 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <BookOpen className="h-6 w-6 text-emerald-500" />
          </div>
          <h2 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Project Information & Defense Overview
          </h2>
        </div>
        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Comprehensive technical documentation, dataset specifications, methodology, limitations, and future scope for Bachelors Software Engineering Project Defense.
        </p>
      </div>

      {/* 1. Project Objective */}
      <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-5 w-5 text-emerald-500" />
          <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            1. Project Purpose & Core Objective
          </h3>
        </div>
        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          The primary objective of this project is to develop an end-to-end <strong>Fuel Efficiency Prediction System</strong> that accurately predicts vehicle fuel consumption (expressed in Miles Per Gallon — <strong>MPG</strong>) using machine learning regression techniques. The system provides an interactive web dashboard for real-time inference, model training inspection, performance comparison, and thermodynamic telematics simulation.
        </p>
      </div>

      {/* 2. Datasets Specifications */}
      <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-5 w-5 text-emerald-500" />
          <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            2. Dataset Truths & Specifications
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Primary Dataset */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider block mb-1">Primary Dataset</span>
            <h4 className={`font-bold text-xs mb-2 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>UCI Auto MPG Dataset</h4>
            <ul className={`text-xs space-y-1.5 list-disc list-inside ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <li><strong>Record Count:</strong> 398 vehicle records</li>
              <li><strong>Feature Inputs (7):</strong> Cylinders, Displacement, Horsepower, Weight, Acceleration, Model Year, Origin</li>
              <li><strong>Target Variable:</strong> MPG (Miles Per Gallon)</li>
              <li><strong>Missing Values:</strong> 6 missing horsepower values imputed via median</li>
            </ul>
          </div>

          {/* Secondary Dataset */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="text-[10px] uppercase font-bold text-cyan-500 tracking-wider block mb-1">Secondary Dataset</span>
            <h4 className={`font-bold text-xs mb-2 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Odometer Mileage Dataset</h4>
            <ul className={`text-xs space-y-1.5 list-disc list-inside ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <li><strong>Record Count:</strong> 5,000 simulated listings</li>
              <li><strong>Feature Inputs (8):</strong> Price, Year, Condition, Cylinders, Fuel, Transmission, Drive, Type</li>
              <li><strong>Target Variable:</strong> Odometer (Miles)</li>
              <li><strong>Missing Values:</strong> 0% (Clean structured data)</li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. ML Models & Preprocessing */}
      <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
        <div className="flex items-center gap-2 mb-4">
          <Cpu className="h-5 w-5 text-emerald-500" />
          <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            3. Machine Learning Methodology & Preprocessing
          </h3>
        </div>

        <div className="space-y-3 text-xs leading-relaxed">
          <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-950/30 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
            <p className="font-bold text-emerald-500 mb-1">Strict Pipeline Standardization:</p>
            <p>
              Features are scaled using <code>StandardScaler</code> fitted <strong>only on the training set</strong> (80/20 train-test split with <code>random_state=42</code>) to strictly eliminate data leakage into the evaluation test set.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <h4 className={`font-bold mb-1 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Linear Regression</h4>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                Parametric baseline model fitting a linear hyperplane. Fast, deterministic, and highly interpretable.
              </p>
            </div>
            <div>
              <h4 className={`font-bold mb-1 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Random Forest Regressor</h4>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                Non-linear ensemble model averaging decisions over 100 decision trees. Captures complex non-linear feature interactions without overfitting.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Evaluation Metrics */}
      <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-emerald-500" />
          <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            4. Evaluation Metrics
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="font-bold text-xs block mb-1">MAE</span>
            <span className="text-[10px] text-slate-400 block mb-2">Mean Absolute Error</span>
            <p className={`text-[11px] leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Measures average magnitude of errors in prediction units.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="font-bold text-xs block mb-1">RMSE</span>
            <span className="text-[10px] text-slate-400 block mb-2">Root Mean Squared Error</span>
            <p className={`text-[11px] leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Squares error terms before averaging, penalizing larger outliers.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="font-bold text-xs text-emerald-500 block mb-1">R² Score</span>
            <span className="text-[10px] text-slate-400 block mb-2">Coefficient of Determination</span>
            <p className={`text-[11px] leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Proportion of total target variance explained by model features.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Telematics Simulator */}
      <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Gauge className="h-5 w-5 text-emerald-500" />
          <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            5. OBD-II Telematics Physics Engine
          </h3>
        </div>
        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          The OBD-II simulator computes instant fuel rate using thermodynamic physical formulas:
          <br />
          <code>Fuel Rate (L/h) = (MAF ÷ 14.7) ÷ 740 g/L × 3600 seconds</code>
          <br />
          where 14.7 is the stoichiometric gasoline air-fuel ratio and 740 g/L is standard gasoline density.
        </p>
      </div>

      {/* 6. Limitations & Future Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Limitations */}
        <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              6. System Limitations
            </h3>
          </div>
          <ul className={`text-xs space-y-2 list-disc list-inside leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <li>UCI Auto MPG dataset consists of 1970s–1980s classic vehicles.</li>
            <li>OBD-II telematics operates as an active thermodynamic mathematical simulator rather than a direct physical ELM327 CAN-bus connection.</li>
            <li>Odometer module utilizes synthetic listing samples matching statistical distributions.</li>
          </ul>
        </div>

        {/* Future Scope */}
        <div className={`p-6 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="flex items-center gap-2 mb-3">
            <Rocket className="h-5 w-5 text-cyan-500" />
            <h3 className={`font-bold text-sm uppercase ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              7. Future Scope
            </h3>
          </div>
          <ul className={`text-xs space-y-2 list-disc list-inside leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <li>Direct Bluetooth ELM327 hardware integration for live vehicle telemetry.</li>
            <li>Energy consumption models for modern Hybrid and Electric Vehicles (EVs).</li>
            <li>Edge-AI mobile application deployment with real-time CAN-bus logging.</li>
          </ul>
        </div>

      </div>

    </div>
  );
}
