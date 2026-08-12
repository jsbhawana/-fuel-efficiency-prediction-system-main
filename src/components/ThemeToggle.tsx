/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../types';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      id="theme-toggle-btn"
      onClick={onToggle}
      className={`relative inline-flex h-9 w-18 items-center rounded-full border p-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 cursor-pointer
        ${isDark 
          ? 'bg-slate-900 border-slate-700 hover:border-slate-500' 
          : 'bg-slate-100 border-slate-300 hover:border-slate-400'
        }`}
      aria-label="Toggle Theme"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 shadow-md
          ${isDark 
            ? 'translate-x-9 bg-slate-800 text-yellow-400' 
            : 'translate-x-0 bg-white text-slate-800'
          }`}
      >
        {isDark ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Sun className="h-4 w-4" />
        )}
      </span>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
