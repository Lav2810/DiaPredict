import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Activity className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base text-white tracking-tight">DiaPredict</span>
          </Link>

          <div className="flex flex-wrap justify-center gap-6 text-slate-400">
            <Link to="/disclaimer" className="hover:text-white transition-colors">Medical Disclaimer</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/nutrition" className="hover:text-white transition-colors">Nutrition Guide</Link>
          </div>
        </div>

        {/* Global Concise Footer Disclaimer (Requirement 3A) */}
        <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/50 text-[11px] text-slate-300 leading-relaxed text-center max-w-4xl mx-auto">
          <strong>Disclaimer:</strong> DiaPredict provides educational machine-learning-based risk estimates and is not a medical diagnostic tool. Consult a qualified healthcare professional for medical advice.
        </div>

        <div className="text-center text-[11px] text-slate-500">
          © {new Date().getFullYear()} DiaPredict. Healthcare-focused educational application.
        </div>
      </div>
    </footer>
  );
};
