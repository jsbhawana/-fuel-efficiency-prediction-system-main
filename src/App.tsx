/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  LayoutGrid, Car, BarChart3, Database, Gauge, Cpu,
  Menu, X, LogOut, ArrowRight, Sun, Moon, Info 
} from 'lucide-react';
import { AppView, ThemeMode } from './types';
import ThemeToggle from './components/ThemeToggle';
import FuelWiseDashboard from './components/FuelWiseDashboard';
import FuelMLPrediction from './components/FuelMLPrediction';
import FuelMLComparison from './components/FuelMLComparison';
import FuelMLDataset from './components/FuelMLDataset';
import FuelMLTraining from './components/FuelMLTraining';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('app');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const isDark = theme === 'dark';

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sidebar navigation options
  const navItems = [
    { id: 'app' as AppView, label: 'app', icon: LayoutGrid, desc: 'Overview Home' },
    { id: 'prediction' as AppView, label: 'prediction', icon: Car, desc: 'ML Prediction Form' },
    { id: 'model-comparison' as AppView, label: 'Model Comparison', icon: BarChart3, desc: 'Metric Benchmarks' },
    { id: 'dataset-dashboard' as AppView, label: 'Dataset Dashboard', icon: Database, desc: 'Exploratory Analysis' },
    { id: 'obd2-dashboard' as AppView, label: 'OBD-II Dashboard', icon: Gauge, desc: 'Live Telematics Simulator' },
  ];

  return (
    <div className={`min-h-screen flex transition-colors duration-300 font-sans
      ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* 1. DESKTOP SIDEBAR */}
      <aside className={`hidden md:flex flex-col w-64 border-r shrink-0 transition-colors duration-300
        ${isDark ? 'bg-slate-900 border-slate-850 bg-opacity-70 backdrop-blur-md' : 'bg-white border-slate-200/65 shadow-sm shadow-slate-200/30'}`}>
        
        {/* Brand Header */}
        <div className={`p-5 flex flex-col gap-1 border-b tracking-tight
          ${isDark ? 'border-slate-850/80 text-white' : 'border-slate-150 text-slate-900'}`}>
          <div className="flex items-center gap-2.5 font-black text-lg">
            <div className="p-1.5 bg-emerald-500 rounded-xl shadow-md shadow-emerald-500/20 flex items-center justify-center">
              <Car className="h-4.5 w-4.5 text-slate-950" />
            </div>
            <span>FuelPulse <span className="text-emerald-500 font-semibold">ML</span></span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1.5">
          <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 px-3.5 mb-2">Navigator</div>
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                id={`sidebar-nav-${item.id}`}
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all text-left cursor-pointer
                  ${isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                    : (isDark 
                        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      )
                  }`}
              >
                <IconComponent className={`h-4 w-4 ${isActive ? 'text-white' : 'text-emerald-500/70'}`} />
                <span className="capitalize">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MOBILE NAV DRAWER */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex">
          <div className={`w-64 p-5 flex flex-col h-full border-r animate-fade-in
            ${isDark ? 'bg-slate-900 border-slate-850 text-slate-100' : 'bg-white border-slate-150 text-slate-800'}`}>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/20">
              <span className="font-bold text-emerald-400 flex items-center gap-2">
                <Car className="h-4.5 w-4.5 text-emerald-400" />
                FuelPulse ML
              </span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-slate-200" />
              </button>
            </div>
            
            <nav className="flex-1 space-y-1.5">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    id={`mobile-nav-${item.id}`}
                    key={item.id}
                    onClick={() => {
                      setActiveView(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer
                      ${isActive
                        ? 'bg-emerald-600 text-white shadow-md'
                        : (isDark ? 'text-slate-400 hover:text-slate-250 hover:bg-slate-850' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100')
                      }`}
                  >
                    <IconComponent className="h-4.5 w-4.5 text-emerald-500/70" />
                    <span className="capitalize">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
        </div>
      )}

      {/* 2. MAIN CONTAINER AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top bar header */}
        <header className={`h-16 border-b flex items-center justify-between px-6 transition-colors duration-300 shrink-0
          ${isDark ? 'bg-slate-900 border-slate-850/80 bg-opacity-40 backdrop-blur-md' : 'bg-white border-slate-150 shadow-sm shadow-slate-100/40'}`}>
          
          <div className="flex items-center gap-3">
            <button
              id="mobile-menu-hamburger"
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 rounded-lg border border-slate-700 hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full animate-pulse
                ${activeView === 'obd2-dashboard' ? 'bg-emerald-400' : 'bg-cyan-400'}`} />
              <span className={`font-bold uppercase tracking-widest text-[10px]
                ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {activeView === 'obd2-dashboard' ? 'OBD-II Telemetry Workspace' : 'Vehicle ML Regression Workspace'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            
            {/* Dark/Light Toggle */}
            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />

            {/* Simulated User Details */}
            <div className="hidden sm:flex flex-col items-end text-right">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Logged in presenter:</span>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-300 text-slate-700">boharaashok32@gmail.com</span>
            </div>

            {/* Logout/Exit button mapping screenshot */}
            <button
              id="btn-app-logout"
              onClick={() => {
                if (activeView !== 'app') setActiveView('app');
              }}
              className={`p-1.5 rounded-lg border flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-all
                ${isDark 
                  ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-800 text-slate-400 hover:text-slate-200' 
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
            >
              <LogOut className="h-3.5 w-3.5 text-emerald-500" />
              <span className="hidden md:inline">Exit Workspace</span>
            </button>
          </div>
        </header>

        {/* 3. DYNAMIC CONTENT SCROLL HUB */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          
          {/* TAB: app (The welcome page dashboard - Screenshot 6!) */}
          {activeView === 'app' && (
            <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-2xl border border-emerald-500/15">
                    <Car className="h-8 w-8 text-emerald-500" />
                  </div>
                  <h1 className={`text-3xl font-extrabold tracking-tight
                    ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                    Fuel Efficiency & Odometer ML
                  </h1>
                </div>
                <p className={`text-sm leading-relaxed max-w-2xl font-medium
                  ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  A machine learning dashboard for vehicle predictions using <strong>Linear Regression</strong> and <strong>Random Forest Regressor</strong> algorithms. Explore predictions, compare model metrics, view training code, and inspect datasets.
                </p>
              </div>

              {/* Informational callout */}
              <div className={`p-5 rounded-2xl border flex items-start gap-3.5 shadow-sm
                ${isDark ? 'bg-slate-900/60 border-slate-850/80 text-slate-300' : 'bg-emerald-50/80 text-slate-800 border-emerald-200'}`}>
                <Info className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div className="text-xs space-y-1.5 leading-relaxed font-medium">
                  <p className={`font-bold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Core Algorithms Used:</p>
                  <p className={isDark ? 'text-slate-400' : 'text-slate-700'}>
                    This project uses two regression algorithms: <strong>Linear Regression</strong> (parametric linear baseline) and <strong>Random Forest Regressor</strong> (non-linear ensemble). Model weights are trained on clean vehicle dataset parameters.
                  </p>
                </div>
              </div>

              {/* Card visual buttons list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* 1. Prediction */}
                <button
                  id="welcome-card-prediction"
                  onClick={() => setActiveView('prediction')}
                  className={`p-6 rounded-2xl border text-left flex items-start justify-between hover:border-emerald-500/50 hover:bg-emerald-500/[0.01] hover:shadow-bento hover:scale-[1.015] group transition-all duration-300 cursor-pointer shadow-sm
                    ${isDark ? 'bg-slate-900 border-slate-850/80 shadow-slate-950/20' : 'bg-white border-slate-150 shadow-slate-200/50'}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-emerald-500" />
                      <h3 className={`font-bold text-sm ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Prediction Workspace</h3>
                    </div>
                    <p className={`text-xs leading-relaxed max-w-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Enter vehicle parameters to predict fuel efficiency (MPG) or odometer mileage using Linear Regression & Random Forest.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500 group-hover:translate-x-1 group-hover:text-emerald-400 transition-all shrink-0" />
                </button>

                {/* 2. Model Comparison */}
                <button
                  id="welcome-card-comparison"
                  onClick={() => setActiveView('model-comparison')}
                  className={`p-6 rounded-2xl border text-left flex items-start justify-between hover:border-emerald-500/50 hover:bg-emerald-500/[0.01] hover:shadow-bento hover:scale-[1.015] group transition-all duration-300 cursor-pointer shadow-sm
                    ${isDark ? 'bg-slate-900 border-slate-850/80 shadow-slate-950/20' : 'bg-white border-slate-150 shadow-slate-200/50'}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-emerald-400" />
                      <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900">Model Comparison</h3>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed max-w-sm">
                      Compare RMSE, R², MAE and fitting times across all trained linear and decision tree regressions.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500 group-hover:translate-x-1 transition-transform shrink-0" />
                </button>

                {/* 4. Dataset Dashboard */}
                <button
                  id="welcome-card-dataset"
                  onClick={() => setActiveView('dataset-dashboard')}
                  className={`p-6 rounded-2xl border text-left flex items-start justify-between hover:border-emerald-500/50 hover:bg-emerald-500/[0.01] hover:shadow-bento hover:scale-[1.015] group transition-all duration-300 cursor-pointer shadow-sm
                    ${isDark ? 'bg-slate-900 border-slate-850/80 shadow-slate-950/20' : 'bg-white border-slate-150 shadow-slate-200/50'}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-emerald-400" />
                      <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900">Dataset Dashboard</h3>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed max-w-sm font-medium">
                      Explore the distributions, missing percentages, targets and statistics of the underlying dataset fleets.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500 group-hover:translate-x-1 group-hover:text-emerald-400 transition-all shrink-0" />
                </button>

                {/* 5. OBD-II Dashboard */}
                <button
                  id="welcome-card-obd"
                  onClick={() => setActiveView('obd2-dashboard')}
                  className={`p-6 rounded-2xl border text-left flex items-start justify-between hover:border-emerald-500/50 hover:bg-emerald-500/[0.01] hover:shadow-bento hover:scale-[1.015] group transition-all duration-300 cursor-pointer shadow-sm
                    ${isDark ? 'bg-slate-900 border-slate-850/80 shadow-slate-950/20' : 'bg-white border-slate-150 shadow-slate-200/50'}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Gauge className="h-5 w-5 text-emerald-400" />
                      <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900">OBD-II Live Telematics</h3>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed max-w-sm font-medium">
                      Simulate real-time driving conditions to calculate instant MAF fuel consumption and eco scores.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500 group-hover:translate-x-1 group-hover:text-emerald-400 transition-all shrink-0" />
                </button>



              </div>
            </div>
          )}

          {/* TAB: prediction */}
          {activeView === 'prediction' && (
            <div className="max-w-4xl mx-auto animate-fade-in">
              <FuelMLPrediction theme={theme} />
            </div>
          )}

          {/* TAB: model-training */}
          {activeView === 'model-training' && (
            <div className="max-w-5xl mx-auto animate-fade-in">
              <FuelMLTraining theme={theme} />
            </div>
          )}

          {/* TAB: Model Comparison */}
          {activeView === 'model-comparison' && (
            <div className="max-w-4xl mx-auto animate-fade-in">
              <FuelMLComparison theme={theme} />
            </div>
          )}

          {/* TAB: Dataset Dashboard */}
          {activeView === 'dataset-dashboard' && (
            <div className="max-w-4xl mx-auto animate-fade-in">
              <FuelMLDataset theme={theme} />
            </div>
          )}

          {/* TAB: OBD-II Dashboard */}
          {activeView === 'obd2-dashboard' && (
            <div className="max-w-5xl mx-auto animate-fade-in">
              <FuelWiseDashboard theme={theme} />
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
