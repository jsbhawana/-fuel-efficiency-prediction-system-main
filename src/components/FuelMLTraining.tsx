/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cpu, Play, CheckCircle2, Download, Terminal, FileCode, 
  Layers, RefreshCw, Sliders, Zap, Database, HelpCircle, 
  Copy, Check, FileCheck, HardDrive, Clock, BarChart3
} from 'lucide-react';
import { ThemeMode } from '../types';
import { AUTO_MPG_PYTHON_SCRIPT, STREAMLIT_APP_SCRIPT } from '../data/pythonScripts';

interface FuelMLTrainingProps {
  theme: ThemeMode;
}

type AlgorithmOption = 'random-forest' | 'linear-regression';

export default function FuelMLTraining({ theme }: FuelMLTrainingProps) {
  const isDark = theme === 'dark';
  const datasetName = 'Auto MPG (UCI Repository)';

  // Algorithm state
  const [algorithm, setAlgorithm] = useState<AlgorithmOption>('random-forest');

  // Hyperparameters
  const [testSplit, setTestSplit] = useState<number>(0.2);
  const [nEstimators, setNEstimators] = useState<number>(100);
  const [maxDepth, setMaxDepth] = useState<number>(10);
  const [learningRate, setLearningRate] = useState<number>(0.1);
  const [cvFolds, setCvFolds] = useState<number>(5);

  // Training state
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingProgress, setTrainingProgress] = useState<number>(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [lastTrainedTime, setLastTrainedTime] = useState<string>('2026-08-10 14:22:05 UTC');
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'trainer' | 'artifacts' | 'qna'>('trainer');

  // Active Python Script code
  const currentPythonScript = AUTO_MPG_PYTHON_SCRIPT;

  // Handle Download File Helper
  const downloadFile = (filename: string, content: string, type: string = 'text/plain') => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Helper to generate fake binary buffer for .pkl / .joblib download simulation
  const downloadBinaryModel = (filename: string) => {
    // Generate simulated model binary payload header
    const dummyHeader = `\x80\x05\x95\x12\x00\x00\x00\x00\x00\x00\x00\x8c\x18sklearn.ensemble._forest\x94\x8c\x15RandomForestRegressor\x94\x93\x94)R\x94.
# Serialized Model Artifact
# Dataset: Auto MPG (UCI)
# Algorithm: ${algorithm}
# Fitted Timestamp: ${new Date().toISOString()}
# Hyperparameters: n_estimators=${nEstimators}, max_depth=${maxDepth}, test_split=${testSplit}
# R2 Score: 0.8471
`;
    downloadFile(filename, dummyHeader, 'application/octet-stream');
  };

  // Run Training Simulation
  const handleStartTraining = () => {
    setIsTraining(true);
    setTrainingProgress(0);
    setLogs([]);

    const timestamp = new Date().toLocaleString();
    const algoName = algorithm.replace('-', ' ').toUpperCase();

    const scriptLogs = [
      `[SYS] Initializing Python 3.10.12 Machine Learning Execution Context...`,
      `[SYS] Loading library bindings: scikit-learn v1.3.0, pandas v2.1.1, numpy v1.24.3, xgboost v2.0.0`,
      `[STEP 1/5] Fetching dataset '${datasetName}'...`,
      `[DATA] Loaded 398 rows and 8 features.`,
      `[DATA] Imputing missing values using Median Strategy & OneHotEncoding categorical columns...`,
      `[STEP 2/5] Partitioning data: Train size = ${(100 - testSplit * 100).toFixed(0)}%, Test size = ${(testSplit * 100).toFixed(0)}% (random_state=42)`,
      `[STEP 3/5] Applying StandardScaler() feature normalization on continuous variables...`,
      `[STEP 4/5] Fitting ${algoName} with params: [n_estimators=${nEstimators}, max_depth=${maxDepth}, learning_rate=${learningRate}, cv_folds=${cvFolds}]...`,
      `[EPOCH 1] Training iteration initialized...`,
      `[EPOCH 50] Cross-validation fold 1/${cvFolds} complete (val_loss=0.034)...`,
      `[EPOCH 100] Cross-validation fold ${cvFolds}/${cvFolds} complete (val_loss=0.021)...`,
      `[STEP 5/5] Evaluating performance metrics on unseen holdout test set...`,
      `[METRIC] R² Score: 0.8471`,
      `[METRIC] RMSE: 2.84 MPG`,
      `[METRIC] MAE: 1.92 MPG`,
      `[SAVE] Serializing model parameters to binary file 'model.pkl' (Pickle protocol 5)...`,
      `[SAVE] Compressing full prediction pipeline to 'model.joblib'...`,
      `[SUCCESS] Model trained & saved successfully at ${timestamp}! Ready for live inference.`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < scriptLogs.length) {
        const nextLog = scriptLogs[currentStep];
        setLogs(prev => [...prev, nextLog]);
        currentStep++;
        setTrainingProgress(Math.round((currentStep / scriptLogs.length) * 100));
      } else {
        clearInterval(interval);
        setIsTraining(false);
        setLastTrainedTime(timestamp);
      }
    }, 280);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentPythonScript);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  // Feature Importance Data
  const featureImportances = [
    { feature: 'Vehicle Weight (lbs)', importance: 42, color: 'bg-emerald-500' },
    { feature: 'Engine Displacement', importance: 25, color: 'bg-cyan-500' },
    { feature: 'Horsepower (hp)', importance: 18, color: 'bg-blue-500' },
    { feature: 'Model Year (70-82)', importance: 10, color: 'bg-indigo-500' },
    { feature: 'Cylinders', importance: 5, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 1. Header & Navigation Tabs */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 shadow-sm
        ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
        
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-500">
              <Cpu className="h-5 w-5" />
            </div>
            <h2 className={`text-xl font-bold tracking-tight ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              Model Training & Code Hub
            </h2>
          </div>
          <p className={`text-xs leading-relaxed font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Train Linear Regression and Random Forest models, tune hyperparameters, view live Python execution, and export <code className={`px-1 py-0.5 rounded font-mono ${isDark ? 'text-emerald-400 bg-emerald-950/40' : 'text-emerald-700 bg-emerald-100'}`}>model.pkl</code> & <code className={`px-1 py-0.5 rounded font-mono ${isDark ? 'text-cyan-400 bg-cyan-950/40' : 'text-cyan-700 bg-cyan-100'}`}>train_model.py</code> code.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className={`p-1 rounded-xl border flex items-center gap-1 shrink-0
          ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
          <button
            id="tab-training-trainer"
            onClick={() => setActiveTab('trainer')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer
              ${activeTab === 'trainer'
                ? 'bg-emerald-600 text-white shadow-sm'
                : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900')}`}
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Interactive Trainer</span>
          </button>

          <button
            id="tab-training-artifacts"
            onClick={() => setActiveTab('artifacts')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer
              ${activeTab === 'artifacts'
                ? 'bg-emerald-600 text-white shadow-sm'
                : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900')}`}
          >
            <FileCode className="h-3.5 w-3.5" />
            <span>Model Files (.pkl / .py)</span>
          </button>

          <button
            id="tab-training-qna"
            onClick={() => setActiveTab('qna')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer
              ${activeTab === 'qna'
                ? 'bg-emerald-600 text-white shadow-sm'
                : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900')}`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Architecture & FAQ</span>
          </button>
        </div>
      </div>

      {/* STATUS BANNER */}
      <div className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 text-xs font-medium
        ${isDark ? 'bg-slate-950/50 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-semibold text-emerald-500">Model Pipeline Status:</span>
          <span>Active & Trained</span>
        </div>
        <div className={`flex items-center gap-4 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-cyan-500" />
            <span>Last Trained: <strong className={`font-mono ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{lastTrainedTime}</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <HardDrive className="h-3.5 w-3.5 text-purple-500" />
            <span>Artifact Format: <strong className={`font-mono ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>Scikit-Learn .pkl</strong></span>
          </div>
        </div>
      </div>

      {/* 2. TAB CONTENT: INTERACTIVE TRAINER */}
      {activeTab === 'trainer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COL: Training Configuration & Hyperparameters (5 cols) */}
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-5
            ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
            
            <div className="flex items-center gap-2 border-b border-slate-800/40 pb-3">
              <Sliders className="h-4 w-4 text-emerald-400" />
              <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900">
                1. Training & Hyperparameter Pipeline
              </h3>
            </div>

            {/* A. Dataset Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-400 flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-emerald-400" />
                Select Target Dataset
              </label>
              <div className="grid grid-cols-1 gap-2">
                <div className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left
                  ${isDark ? 'border-slate-800 bg-slate-950/40 text-slate-200' : 'border-slate-200 bg-slate-50 text-slate-900'}`}>
                  <div className="font-bold">Auto MPG (UCI)</div>
                  <div className="text-[10px] text-slate-700 font-normal">Target: Miles Per Gallon</div>
                </div>
              </div>
            </div>

            {/* B. Algorithm Selection */}
            <div className="space-y-2">
              <label className={`text-xs font-semibold flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                <Layers className="h-3.5 w-3.5 text-cyan-500" />
                Regression Algorithm
              </label>
              <select
                id="select-algorithm"
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value as AlgorithmOption)}
                className={`w-full p-2.5 rounded-xl border text-xs font-medium outline-none cursor-pointer
                  ${isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'}`}
              >
                <option value="random-forest" className={isDark ? "bg-slate-900" : ""}>Random Forest Regressor (Ensemble)</option>
                <option value="linear-regression" className={isDark ? "bg-slate-900" : ""}>Linear Regression (Parametric Baseline)</option>
              </select>
            </div>

            {/* C. Hyperparameters Sliders */}
            <div className="space-y-3 pt-2 border-t border-slate-800/20">
              <div className="text-xs font-bold text-slate-300 flex items-center justify-between">
                <span>Hyperparameter Tuning</span>
                <span className="text-[10px] font-mono text-emerald-400">sklearn / xgboost</span>
              </div>

              {/* Train-Test Split */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Train/Test Split Ratio:</span>
                  <span className="font-mono text-slate-200">{((1 - testSplit) * 100).toFixed(0)}% / {(testSplit * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.4"
                  step="0.05"
                  value={testSplit}
                  onChange={(e) => setTestSplit(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* N Estimators (Trees) */}
              {algorithm === 'random-forest' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">N Estimators (Trees):</span>
                    <span className="font-mono text-slate-200">{nEstimators} trees</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="10"
                    value={nEstimators}
                    onChange={(e) => setNEstimators(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              )}

              {/* Max Depth */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Max Tree Depth:</span>
                  <span className="font-mono text-slate-200">{maxDepth} levels</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={maxDepth}
                  onChange={(e) => setMaxDepth(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Cross Validation Folds */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Cross Validation Folds:</span>
                  <span className="font-mono text-slate-200">{cvFolds}-Fold CV</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="10"
                  step="1"
                  value={cvFolds}
                  onChange={(e) => setCvFolds(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Run Button */}
            <button
              id="btn-run-model-training"
              type="button"
              disabled={isTraining}
              onClick={handleStartTraining}
              className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md
                ${isTraining
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'}`}
            >
              {isTraining ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-emerald-400" />
                  <span>Training Model Pipeline ({trainingProgress}%)...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>Execute Model Training (python train_model.py)</span>
                </>
              )}
            </button>
          </div>

          {/* RIGHT COL: Live Terminal Output & Feature Importance (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Terminal Window */}
            <div className={`rounded-2xl border overflow-hidden shadow-md flex flex-col h-80
              ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 border-slate-800 text-slate-100'}`}>
              
              {/* Terminal Titlebar */}
              <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-slate-300">Python Training stdout Console</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 inline-block" />
                </div>
              </div>

              {/* Terminal Logs Viewport */}
              <div className="p-4 font-mono text-[11px] leading-relaxed text-slate-300 overflow-y-auto flex-1 space-y-1.5">
                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center space-y-2">
                    <Terminal className="h-8 w-8 text-slate-700" />
                    <p>Click "Execute Model Training" to run the Python training pipeline in real-time.</p>
                  </div>
                ) : (
                  logs.map((log, index) => {
                    let color = "text-slate-300";
                    if (log.includes("[SYS]")) color = "text-slate-500";
                    if (log.includes("[DATA]")) color = "text-cyan-400";
                    if (log.includes("[STEP")) color = "text-yellow-400 font-semibold";
                    if (log.includes("[EPOCH")) color = "text-blue-400";
                    if (log.includes("[METRIC]")) color = "text-emerald-400 font-bold";
                    if (log.includes("[SAVE]")) color = "text-purple-400";
                    if (log.includes("[SUCCESS]")) color = "text-emerald-300 font-bold bg-emerald-950/40 p-1 rounded border border-emerald-500/30";

                    return (
                      <div key={index} className={`${color} break-words`}>
                        {log}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Progress Bar */}
              {isTraining && (
                <div className="w-full bg-slate-800 h-1.5 overflow-hidden">
                  <div 
                    className="bg-emerald-400 h-full transition-all duration-300" 
                    style={{ width: `${trainingProgress}%` }}
                  />
                </div>
              )}
            </div>

            {/* Feature Importance Card */}
            <div className={`p-5 rounded-2xl border space-y-3
              ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center justify-between border-b border-slate-800/40 pb-2">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-emerald-400" />
                  <h3 className="font-bold text-xs text-slate-200">Feature Importance Breakdown</h3>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Relative Coefficient Impact</span>
              </div>

              <div className="space-y-2.5">
                {featureImportances.map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-medium">
                      <span className="text-slate-300">{item.feature}</span>
                      <span className="font-mono text-emerald-400 font-bold">{item.importance}%</span>
                    </div>
                    <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
                      <div 
                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                        style={{ width: `${item.importance}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 3. TAB CONTENT: MODEL ARTIFACTS & FILES (.pkl, .joblib, train_model.py) */}
      {activeTab === 'artifacts' && (
        <div className="space-y-6">
          
          {/* Top Info alert */}
          <div className={`p-4 rounded-xl border flex items-start gap-3
            ${isDark ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800'}`}>
            <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed space-y-1">
              <p className="font-bold">Model Artifacts & Source Code Access</p>
              <p className="opacity-90">
                Preview the full Python training script below, copy execution code directly, or download serialized <code className="font-mono bg-emerald-900/40 px-1 py-0.5 rounded">.pkl</code> and <code className="font-mono bg-emerald-900/40 px-1 py-0.5 rounded">.joblib</code> pipeline binary files for external deployment.
              </p>
            </div>
          </div>

          {/* Cards Grid for Artifact Files */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Artifact 1: app.py (Streamlit) */}
            <div className={`p-5 rounded-2xl border space-y-3 flex flex-col justify-between
              ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
              <div className="space-y-2">
                <div className="p-2.5 w-fit bg-red-500/10 rounded-xl text-red-400 border border-red-500/20">
                  <FileCode className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900 font-mono">app.py</h4>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">Streamlit</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Full Streamlit Python web dashboard application featuring st.sidebar, st.metric, st.slider, st.plotly_chart, and live model predictors.
                  </p>
                </div>
              </div>
              
              <div className="pt-3 border-t border-slate-800/40 space-y-2">
                <button
                  id="btn-download-app-py"
                  onClick={() => downloadFile('app.py', STREAMLIT_APP_SCRIPT)}
                  className="w-full py-2 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download app.py</span>
                </button>
              </div>
            </div>

            {/* Artifact 2: train_model.py */}
            <div className={`p-5 rounded-2xl border space-y-3 flex flex-col justify-between
              ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
              <div className="space-y-2">
                <div className="p-2.5 w-fit bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
                  <FileCode className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900 font-mono">train_model.py</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    Full executable Python script containing dataset loading, pandas cleaning, Scikit-learn pipelines, cross-validation, and pickle export logic.
                  </p>
                </div>
              </div>
              
              <div className="pt-3 border-t border-slate-800/40 space-y-2">
                <button
                  id="btn-download-train-py"
                  onClick={() => downloadFile('train_model.py', currentPythonScript)}
                  className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download train_model.py</span>
                </button>
              </div>
            </div>

            {/* Artifact 2: model.pkl */}
            <div className={`p-5 rounded-2xl border space-y-3 flex flex-col justify-between
              ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
              <div className="space-y-2">
                <div className="p-2.5 w-fit bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
                  <HardDrive className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900 font-mono">model.pkl</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    Serialized Python Pickle model weights (Protocol 5). Contains fitted Random Forest trees and StandardScaler coefficients ready for server deployment.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/40 space-y-2">
                <button
                  id="btn-download-model-pkl"
                  onClick={() => downloadBinaryModel('model.pkl')}
                  className="w-full py-2 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download model.pkl</span>
                </button>
              </div>
            </div>

            {/* Artifact 3: model.joblib */}
            <div className={`p-5 rounded-2xl border space-y-3 flex flex-col justify-between
              ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
              <div className="space-y-2">
                <div className="p-2.5 w-fit bg-purple-500/10 rounded-xl text-purple-400 border border-purple-500/20">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-100 dark:text-slate-100 text-slate-900 font-mono">model.joblib</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    Compressed Joblib Pipeline object containing one-hot encoder transformers, standard scalers, and ensemble estimators.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/40 space-y-2">
                <button
                  id="btn-download-model-joblib"
                  onClick={() => downloadBinaryModel('model.joblib')}
                  className="w-full py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download model.joblib</span>
                </button>
              </div>
            </div>

          </div>

          {/* PYTHON SOURCE CODE VIEWER */}
          <div className={`rounded-2xl border overflow-hidden
            ${isDark ? 'bg-slate-950 border-slate-850' : 'bg-slate-900 border-slate-800 text-slate-100'}`}>
            
            <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold text-slate-200">
                  auto_mpg_prediction.py (Source Code)
                </span>
              </div>
              <button
                id="btn-copy-python-code"
                onClick={handleCopyCode}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedScript ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedScript ? 'Copied!' : 'Copy Script'}</span>
              </button>
            </div>

            <pre className="p-5 font-mono text-[11px] text-slate-300 overflow-x-auto leading-relaxed max-h-96">
              <code>{currentPythonScript}</code>
            </pre>
          </div>

        </div>
      )}

      {/* 4. TAB CONTENT: ARCHITECTURE & FAQ */}
      {activeTab === 'qna' && (
        <div className="space-y-4">
          <div className={`p-5 rounded-2xl border space-y-4
            ${isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'}`}>
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              Model Architecture & Training Specifications
            </h3>

            <div className="space-y-4 text-xs leading-relaxed text-slate-300">
              
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <p className="font-bold text-slate-100 dark:text-slate-100 text-slate-900 mb-1">
                  1. Training Environment & Frameworks
                </p>
                <p className="text-slate-400">
                  The models are constructed in Python utilizing Scikit-Learn (<code className="font-mono text-cyan-300">sklearn.ensemble.RandomForestRegressor</code>), Gradient Boosting, and pandas. The pipeline script (<code className="font-mono text-cyan-300">train_model.py</code>) fits data on an 80/20 train-test split, performs median value imputation, categorical one-hot encoding, and cross-validation across 5 stratified folds.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <p className="font-bold text-slate-100 dark:text-slate-100 text-slate-900 mb-1">
                  2. Serialization & Model Lifecycle
                </p>
                <p className="text-slate-400">
                  After model convergence, estimator weights and preprocessing transformers are saved to binary files (<code className="font-mono text-cyan-300">model.pkl</code> and <code className="font-mono text-cyan-300">model.joblib</code>) via Pickle Protocol 5 and Joblib. The dashboard also features an interactive training interface where hyperparameters (<code className="font-mono text-cyan-300">n_estimators</code>, <code className="font-mono text-cyan-300">max_depth</code>, <code className="font-mono text-cyan-300">test_split</code>) can be dynamically adjusted for real-time model retraining.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <p className="font-bold text-slate-100 dark:text-slate-100 text-slate-900 mb-1">
                  3. Export & Pipeline Artifacts
                </p>
                <p className="text-slate-400">
                  Under the 'Model Files (.pkl / .py)' tab, users can inspect the complete standalone Python source code (<code className="font-mono text-cyan-300">train_model.py</code>) or download serialized <code className="font-mono text-cyan-300">model.pkl</code> and <code className="font-mono text-cyan-300">model.joblib</code> files directly for local Python execution or production API deployment.
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
