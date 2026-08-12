/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Gauge, Activity, Flame, ShieldAlert, Navigation, 
  Settings, Play, Pause, RefreshCw, AlertCircle, Info 
} from 'lucide-react';
import { ThemeMode } from '../types';

interface FuelWiseDashboardProps {
  theme: ThemeMode;
}

// Preset driving profiles for the simulator
const SIMULATOR_PROFILES = [
  { name: 'Idle State (Stoplight)', speed: 0, rpm: 800, throttle: 5, maf: 3.5, load: 15 },
  { name: 'Normal Urban Accel', speed: 25, rpm: 2100, throttle: 25, maf: 18.2, load: 45 },
  { name: 'Aggressive Launch (Sport)', speed: 65, rpm: 4800, throttle: 85, maf: 85.0, load: 92 },
  { name: 'Highway Cruise (Eco)', speed: 95, rpm: 1800, throttle: 18, maf: 14.5, load: 35 },
  { name: 'Mountain Climb (High Load)', speed: 50, rpm: 3200, throttle: 60, maf: 48.0, load: 80 },
  { name: 'Deceleration / Coasting', speed: 45, rpm: 1200, throttle: 0, maf: 2.1, load: 5 }
];

export default function FuelWiseDashboard({ theme }: FuelWiseDashboardProps) {
  const isDark = theme === 'dark';

  // Simulation controls
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isAutoDrive, setIsAutoDrive] = useState<boolean>(true);
  const [currentProfileIndex, setCurrentProfileIndex] = useState<number>(3); // start in Highway Cruise

  // Interactive slider controls (used in manual mode)
  const [manualSpeed, setManualSpeed] = useState<number>(95);
  const [manualRpm, setManualRpm] = useState<number>(1800);
  const [manualThrottle, setManualThrottle] = useState<number>(18);
  const [manualLoad, setManualLoad] = useState<number>(35);
  const [manualFuelLevel, setManualFuelLevel] = useState<number>(78);

  // Live simulation outputs
  const [maf, setMaf] = useState<number>(14.5);
  const [speed, setSpeed] = useState<number>(95);
  const [rpm, setRpm] = useState<number>(1800);
  const [load, setLoad] = useState<number>(35);
  const [throttle, setThrottle] = useState<number>(18);
  const [fuelLevel, setFuelLevel] = useState<number>(78);

  // Cumulative trip metrics
  const [tripDistance, setTripDistance] = useState<number>(1.24); // in km
  const [tripFuelBurned, setTripFuelBurned] = useState<number>(0.102); // in Liters
  const [idleTime, setIdleTime] = useState<number>(14); // in seconds
  const [aggressiveEvents, setAggressiveEvents] = useState<number>(1);
  const [ecoScore, setEcoScore] = useState<number>(92);
  
  // Historical chart data (rolling 30 readings)
  const [consumptionHistory, setConsumptionHistory] = useState<number[]>(
    Array.from({ length: 30 }, () => 4.5 + Math.random() * 2)
  );

  // Real-time animation loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      let targetSpeed = manualSpeed;
      let targetRpm = manualRpm;
      let targetThrottle = manualThrottle;
      let targetLoad = manualLoad;
      let targetMaf = 0;
      let targetFuelLevel = fuelLevel;

      if (isAutoDrive) {
        // Automatically cycle profiles slowly or add random drift
        const profile = SIMULATOR_PROFILES[currentProfileIndex];
        
        // Add minor stochastic fluctuations to make it look active & organic
        const driftSpeed = (Math.random() - 0.5) * 4;
        const driftRpm = (Math.random() - 0.5) * 80;
        const driftThrottle = (Math.random() - 0.5) * 2;
        
        targetSpeed = Math.max(0, Math.min(180, profile.speed + driftSpeed));
        targetRpm = Math.max(600, Math.min(6500, profile.rpm + driftRpm));
        targetThrottle = Math.max(0, Math.min(100, profile.throttle + driftThrottle));
        targetLoad = Math.max(5, Math.min(100, profile.load + (Math.random() - 0.5) * 3));
        targetMaf = profile.maf + (Math.random() - 0.5) * 1.5;
      } else {
        // Manual controls
        targetSpeed = manualSpeed;
        targetRpm = manualRpm;
        targetThrottle = manualThrottle;
        targetLoad = manualLoad;
        // Estimate MAF logically: MAF = RPM * engine_displacement * volumetric_efficiency / constants
        // For a 2.0L engine: MAF ~ RPM * 2.0 * 0.8 / 120 + throttle adjustment
        targetMaf = (targetRpm * 2.0 * 0.8) / 120 + (targetThrottle * 0.3);
      }

      // Constrain fuel level
      targetFuelLevel = Math.max(0, targetFuelLevel - 0.0003 * (targetThrottle / 20 + 0.5));

      // 1. Calculate Fuel flow rate in Liters per hour (L/h) using the MAF Formula
      // fuel_lh = (MAF / AFR) / fuel_density * 3600
      // Gasoline AFR = 14.7, density = 740 g/L
      const computedLh = (targetMaf / 14.7) / 740 * 3600;

      // Update state
      setSpeed(Number(targetSpeed.toFixed(1)));
      setRpm(Math.round(targetRpm));
      setThrottle(Math.round(targetThrottle));
      setLoad(Math.round(targetLoad));
      setMaf(Number(targetMaf.toFixed(2)));
      setFuelLevel(Number(targetFuelLevel.toFixed(4)));

      // Rolling chart updates
      setConsumptionHistory(prev => {
        const next = [...prev.slice(1), Number(computedLh.toFixed(2))];
        return next;
      });

      // 2. Accumulate trip diagnostics
      // Speed in km/h -> km per second = speed / 3600
      const incrementKm = targetSpeed / 3600;
      setTripDistance(prev => prev + incrementKm);

      // L/h -> Liters per second = L/h / 3600
      const incrementL = computedLh / 3600;
      setTripFuelBurned(prev => prev + incrementL);

      // Track idling
      if (targetRpm > 0 && targetSpeed < 1) {
        setIdleTime(prev => prev + 1);
      }

      // Track aggressive events (sudden throttle spikes or high RPM/load combinations)
      if (targetThrottle > 75 && targetRpm > 4000) {
        // 5% chance to register an event every second when abusing the engine
        if (Math.random() > 0.85) {
          setAggressiveEvents(prev => prev + 1);
          setEcoScore(prev => Math.max(40, prev - 5));
        }
      }

      // Slowly adjust Eco Score towards target
      let targetEco = 95;
      if (targetSpeed === 0) {
        targetEco = 80; // Idling drops score slightly
      } else if (targetThrottle > 60 || targetSpeed > 130) {
        targetEco = 60; // Bad economy
      } else if (targetSpeed >= 70 && targetSpeed <= 100) {
        targetEco = 98; // Ideal cruising speed range
      }
      setEcoScore(prev => {
        const diff = targetEco - prev;
        return Number((prev + diff * 0.05).toFixed(1));
      });

    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, isAutoDrive, currentProfileIndex, manualSpeed, manualRpm, manualThrottle, manualLoad, fuelLevel]);

  // Fuel efficiency calculations
  // Instant consumption rate
  const instantFuelRateLh = (maf / 14.7) / 740 * 3600;
  
  // L/100km = (L/h / km/h) * 100
  const instantL100km = speed > 0 ? (instantFuelRateLh / speed) * 100 : 0;
  // MPG = 235.215 / (L/100km)
  const instantMPG = instantL100km > 0 ? 235.215 / instantL100km : 0;

  // Average trip efficiency
  const avgL100km = tripDistance > 0 ? (tripFuelBurned / tripDistance) * 100 : 0;
  const avgMPG = avgL100km > 0 ? 235.215 / avgL100km : 0;

  const handleResetTrip = () => {
    setTripDistance(0);
    setTripFuelBurned(0);
    setIdleTime(0);
    setAggressiveEvents(0);
    setEcoScore(95);
  };

  // Generate SVG coordinates for consumption line chart
  const padding = 30;
  const width = 600;
  const height = 180;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxVal = Math.max(...consumptionHistory, 12);
  const points = consumptionHistory.map((val, idx) => {
    const x = padding + (idx / (consumptionHistory.length - 1)) * chartWidth;
    // inverted y because SVG starts at top
    const y = height - padding - (val / maxVal) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className={`space-y-6 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Simulation Master Controls Bar */}
      <div className={`p-4 rounded-xl border flex flex-wrap gap-4 items-center justify-between shadow-sm transition-all duration-200
        ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isDark ? 'bg-emerald-950/40 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
            <Gauge className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">OBD-II Real-time Simulator</h3>
            <p className="text-xs text-slate-400">Simulate drive feeds and calculate live thermodynamic engine parameters</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Play/Pause */}
          <button
            id="play-pause-sim-btn"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer
              ${isPlaying 
                ? 'bg-amber-600 hover:bg-amber-500 text-white' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause Sim' : 'Resume Sim'}
          </button>

          {/* Mode Switcher */}
          <button
            id="toggle-autodrive-btn"
            onClick={() => setIsAutoDrive(!isAutoDrive)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer
              ${isAutoDrive 
                ? (isDark ? 'bg-slate-800 text-emerald-400 hover:bg-slate-700' : 'bg-slate-100 text-emerald-600 hover:bg-slate-200')
                : (isDark ? 'bg-slate-800 text-orange-400 hover:bg-slate-700' : 'bg-slate-100 text-orange-600 hover:bg-slate-200')
              }`}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Mode: {isAutoDrive ? 'Auto-Drive' : 'Manual Sliders'}
          </button>

          {/* Reset Trip */}
          <button
            id="reset-trip-btn"
            onClick={handleResetTrip}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer
              ${isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
          >
            Reset Trip
          </button>
        </div>
      </div>

      {/* Manual Sliders or Auto-drive Presets Panel */}
      <div className={`p-5 rounded-2xl border shadow-md transition-all duration-300 hover:shadow-lg
        ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
        {isAutoDrive ? (
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400 block mb-3">Auto-Drive Driving Scenarios</span>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
              {SIMULATOR_PROFILES.map((prof, idx) => (
                <button
                  id={`scenario-${idx}-btn`}
                  key={idx}
                  onClick={() => setCurrentProfileIndex(idx)}
                  className={`p-3 rounded-lg border text-left transition-all text-xs cursor-pointer
                    ${currentProfileIndex === idx 
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-medium' 
                      : (isDark 
                          ? 'border-slate-800 bg-slate-950/40 text-slate-300 hover:border-slate-700' 
                          : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:border-slate-200'
                        )
                    }`}
                >
                  <p className="font-semibold truncate">{prof.name}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{prof.speed} km/h • {prof.rpm} rpm</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-slate-400 block">Manual Telemetry Adjusters</span>
              <div className="flex items-center gap-1.5 text-[11px] text-amber-500">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Adjust inputs to recalculate instantaneous MPG & fuel rate live</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {/* Speed */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Speed:</span>
                  <span className="text-emerald-400 font-mono">{manualSpeed} km/h</span>
                </div>
                <input
                  id="slider-speed"
                  type="range"
                  min="0"
                  max="180"
                  value={manualSpeed}
                  onChange={(e) => setManualSpeed(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer dark:bg-slate-800"
                />
              </div>

              {/* RPM */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Engine RPM:</span>
                  <span className="text-emerald-400 font-mono">{manualRpm} rpm</span>
                </div>
                <input
                  id="slider-rpm"
                  type="range"
                  min="600"
                  max="7000"
                  step="50"
                  value={manualRpm}
                  onChange={(e) => setManualRpm(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer dark:bg-slate-800"
                />
              </div>

              {/* Throttle */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Throttle Position:</span>
                  <span className="text-emerald-400 font-mono">{manualThrottle}%</span>
                </div>
                <input
                  id="slider-throttle"
                  type="range"
                  min="0"
                  max="100"
                  value={manualThrottle}
                  onChange={(e) => setManualThrottle(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer dark:bg-slate-800"
                />
              </div>

              {/* Load */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Engine Load:</span>
                  <span className="text-emerald-400 font-mono">{manualLoad}%</span>
                </div>
                <input
                  id="slider-load"
                  type="range"
                  min="5"
                  max="100"
                  value={manualLoad}
                  onChange={(e) => setManualLoad(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer dark:bg-slate-800"
                />
              </div>

              {/* Fuel Level */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Fuel Level:</span>
                  <span className="text-emerald-400 font-mono">{manualFuelLevel}%</span>
                </div>
                <input
                  id="slider-fuel"
                  type="range"
                  min="0"
                  max="100"
                  value={manualFuelLevel}
                  onChange={(e) => setManualFuelLevel(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer dark:bg-slate-800"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Instant Efficiency */}
        <div id="card-instant-efficiency" className={`p-5 rounded-2xl border relative overflow-hidden transition-all duration-300 shadow-md hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Instant Efficiency</span>
            <Activity className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono">
              {speed > 0 ? instantL100km.toFixed(1) : '0.0'}
            </span>
            <span className="text-xs text-slate-400 font-semibold">L/100km</span>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-1">
            {speed > 0 ? instantMPG.toFixed(1) : '0.0'} MPG
          </p>
          <div className="absolute bottom-0 left-0 h-1 bg-emerald-500/50 w-full" />
        </div>

        {/* Trip Average */}
        <div id="card-trip-average" className={`p-5 rounded-2xl border relative overflow-hidden transition-all duration-300 shadow-md hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Trip Average</span>
            <Navigation className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono">
              {tripDistance > 0 ? avgL100km.toFixed(1) : '—'}
            </span>
            <span className="text-xs text-slate-400 font-semibold">L/100km</span>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-1">
            {tripDistance > 0 ? `${tripDistance.toFixed(2)} km - ${tripFuelBurned.toFixed(2)} L` : '0.00 km - 0.00 L'}
          </p>
          <div className="absolute bottom-0 left-0 h-1 bg-cyan-500/50 w-full" />
        </div>

        {/* Eco Score */}
        <div id="card-eco-score" className={`p-5 rounded-2xl border relative overflow-hidden transition-all duration-300 shadow-md hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Eco Score</span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black font-mono">{Math.round(ecoScore)}</span>
            <span className="text-xs text-slate-400 font-semibold">/ 100</span>
          </div>
          <p className="text-xs text-slate-400 font-semibold mt-1">
            {ecoScore >= 90 ? 'Smooth driving' : ecoScore >= 75 ? 'Moderate driving' : 'Aggressive driving detected'}
          </p>
          <div className={`absolute bottom-0 left-0 h-1 w-full 
            ${ecoScore >= 90 ? 'bg-emerald-500' : ecoScore >= 75 ? 'bg-amber-500' : 'bg-red-500'}`} />
        </div>
      </div>

      {/* OBD-II Core Parameter Grid */}
      <div className="space-y-3">
        <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">OBD-II LIVE PARAMETERS</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          
          {/* MAF */}
          <div id="obd-maf" className={`p-4 rounded-xl border transition-all duration-200 shadow-sm
            ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[10px] text-slate-400 font-bold block mb-1 uppercase">MAF</span>
            <div className="text-lg font-black font-mono">{maf} <span className="text-[10px] font-normal text-slate-400">g/s</span></div>
            <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Air entering engine</span>
          </div>

          {/* Speed */}
          <div id="obd-speed" className={`p-4 rounded-xl border transition-all duration-200 shadow-sm
            ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[10px] text-slate-400 font-bold block mb-1 uppercase">Vehicle Speed</span>
            <div className="text-lg font-black font-mono">{speed} <span className="text-[10px] font-normal text-slate-400">km/h</span></div>
            <span className="text-[10px] text-slate-400 mt-1 block leading-tight">VSS Telemetry</span>
          </div>

          {/* RPM */}
          <div id="obd-rpm" className={`p-4 rounded-xl border transition-all duration-200 shadow-sm
            ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/50 border-slate-100'}`}>
            <span className="text-[10px] text-slate-400 font-bold block mb-1 uppercase">Engine RPM</span>
            <div className="text-lg font-black font-mono">{rpm} <span className="text-[10px] font-normal text-slate-400">rpm</span></div>
            <span className="text-[10px] text-slate-400 mt-1 block leading-tight">Revolutions/min</span>
          </div>

          {/* Load */}
          <div id="obd-load" className={`p-4 rounded-xl border transition-all duration-200 shadow-sm
            ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/50 border-slate-100'}`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Engine Load</span>
              <span className="text-[10px] font-mono font-bold text-slate-300">{load}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div className="bg-emerald-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${load}%` }} />
            </div>
            <span className="text-[10px] text-slate-400 mt-2 block leading-tight">Capacity capacity</span>
          </div>

          {/* Throttle */}
          <div id="obd-throttle" className={`p-4 rounded-xl border transition-all duration-200 shadow-sm
            ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/50 border-slate-100'}`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Throttle</span>
              <span className="text-[10px] font-mono font-bold text-slate-300">{throttle}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${throttle}%` }} />
            </div>
            <span className="text-[10px] text-slate-400 mt-2 block leading-tight">Pedal position</span>
          </div>

          {/* Fuel Level */}
          <div id="obd-fuel" className={`p-4 rounded-xl border transition-all duration-200 shadow-sm
            ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/50 border-slate-100'}`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Fuel Level</span>
              <span className="text-[10px] font-mono font-bold text-slate-300">{Math.round(fuelLevel)}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div className="bg-amber-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${fuelLevel}%` }} />
            </div>
            <span className="text-[10px] text-slate-400 mt-2 block leading-tight">Remaining tank</span>
          </div>

        </div>
      </div>

      {/* Interactive Line Chart & Science Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Instant Fuel Consumption Chart */}
        <div id="fuel-consumption-chart-panel" className={`p-5 rounded-2xl border lg:col-span-2 shadow-md transition-all duration-300 hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wide">Instant Fuel Consumption</h4>
              <p className="text-xs text-slate-400">
                Formula: MAF ÷ 14.7 (Air-Fuel Ratio) ÷ 740 g/L gasoline density × 3600s
              </p>
            </div>
            <div className="text-right">
              <div className="text-xl font-black text-emerald-400 font-mono">
                {instantFuelRateLh.toFixed(2)} <span className="text-xs font-normal text-slate-400">L/h</span>
              </div>
            </div>
          </div>

          {/* SVG Line Graph */}
          <div className="relative h-[200px] w-full bg-slate-950/40 rounded-xl overflow-hidden border border-slate-800/20">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Gridlines */}
              {Array.from({ length: 4 }).map((_, idx) => {
                const y = padding + (idx / 3) * chartHeight;
                const value = (maxVal - (idx / 3) * maxVal).toFixed(1);
                return (
                  <g key={idx}>
                    <line 
                      x1={padding} 
                      y1={y} 
                      x2={width - padding} 
                      y2={y} 
                      stroke={isDark ? '#334155' : '#cbd5e1'} 
                      strokeWidth="0.5" 
                      strokeDasharray="4 4" 
                    />
                    <text 
                      x={padding - 5} 
                      y={y + 4} 
                      fill="#94a3b8" 
                      fontSize="9" 
                      fontFamily="monospace" 
                      textAnchor="end"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              {/* Area under the line */}
              <polygon
                points={`${padding},${height - padding} ${points} ${width - padding},${height - padding}`}
                fill="url(#chart-grad)"
              />

              {/* The Line */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />

              {/* End pointer node */}
              {consumptionHistory.length > 0 && (
                <circle
                  cx={padding + chartWidth}
                  cy={height - padding - (consumptionHistory[consumptionHistory.length - 1] / maxVal) * chartHeight}
                  r="5"
                  fill="#10b981"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              )}
            </svg>
          </div>
        </div>

        {/* Dynamic Science Detail Panel */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between shadow-md transition-all duration-300 hover:shadow-lg
          ${isDark ? 'bg-slate-900/60 border-slate-850/80 backdrop-blur-md' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-emerald-400" />
              <h4 className="font-semibold text-sm">Thermodynamic Science Note</h4>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              When accelerating, the engine opens the throttle, letting more air in. The ECU senses this air rise via the 
              <strong> Mass Air Flow (MAF)</strong> sensor. 
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              To achieve clean combustion, the engine injects exactly 1g of gasoline for every 14.7g of air (the stoichiometric AFR). 
              Our simulator implements this exact formula in real-time.
            </p>

            <div className={`p-3 rounded-lg text-[11px] font-mono leading-relaxed space-y-1
              ${isDark ? 'bg-slate-950/70 border border-slate-800 text-slate-300' : 'bg-slate-50 border border-slate-100 text-slate-700'}`}>
              <div className="text-emerald-500 font-bold mb-1">Real-time Calculation:</div>
              <div>MAF: {maf} g/sec</div>
              <div>Fuel Rate = {maf} ÷ 14.7 = {(maf/14.7).toFixed(3)} g/sec</div>
              <div>Density = 740 g/Liter</div>
              <div>Rate L/h = {(maf/14.7/740*3600).toFixed(2)} Liters/hour</div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/40 mt-4 flex justify-between items-center text-xs">
            <span className="text-slate-400">OBD-II Connection Status</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              OBD-II LIVE FEED
            </span>
          </div>
        </div>

      </div>

      {/* Bottom Row - Idle Time, Aggressive Events, Trip Distance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Idle Time */}
        <div id="card-idle-time" className={`p-5 rounded-2xl border flex items-center gap-4 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.015]
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className={`p-3 rounded-lg ${isDark ? 'bg-amber-950/30 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Idle Time</span>
            <div className="text-xl font-black font-mono">{idleTime}s</div>
            <p className="text-[10px] text-slate-400">RPM &gt; 0, Speed = 0</p>
          </div>
        </div>

        {/* Aggressive Events */}
        <div id="card-aggressive-events" className={`p-5 rounded-2xl border flex items-center gap-4 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.015]
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className={`p-3 rounded-lg ${isDark ? 'bg-red-950/30 text-red-400' : 'bg-red-50 text-red-600'}`}>
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Aggressive Events</span>
            <div className="text-xl font-black font-mono text-red-400">{aggressiveEvents}</div>
            <p className="text-[10px] text-slate-400">Hard acceleration / brake</p>
          </div>
        </div>

        {/* Trip Distance */}
        <div id="card-trip-distance" className={`p-5 rounded-2xl border flex items-center gap-4 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.015]
          ${isDark ? 'bg-slate-900/60 border-slate-850/80' : 'bg-white border-slate-200/60 shadow-slate-200/40'}`}>
          <div className={`p-3 rounded-lg ${isDark ? 'bg-cyan-950/30 text-cyan-400' : 'bg-cyan-50 text-cyan-600'}`}>
            <Navigation className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Trip Distance</span>
            <div className="text-xl font-black font-mono">{tripDistance.toFixed(2)} km</div>
            <p className="text-[10px] text-slate-400">{tripFuelBurned.toFixed(3)} L fuel burned</p>
          </div>
        </div>
      </div>

    </div>
  );
}
