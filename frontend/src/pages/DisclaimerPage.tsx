import React from 'react';
import { ShieldAlert, Activity } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const DisclaimerPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 py-10 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Medical Disclaimer & Terms of Use
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Important information regarding the educational scope of the DiaPredict application.
          </p>
        </div>

        <div className="custom-card p-6 sm:p-8 space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-900 space-y-1">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-blue-600" />
              <span>Educational Healthcare Application Scope</span>
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              DiaPredict is an educational machine-learning health assessment platform. It does not provide medical diagnoses, treatment plans, or clinical prescriptions.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">1. Not a Substitute for Professional Medical Advice</h2>
            <p>
              The Machine Learning (ML) predictions and risk estimations provided by DiaPredict are calculated using statistical pattern recognition from educational datasets. They should never replace direct evaluation by a licensed medical practitioner.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">2. Emergency Medical Situations</h2>
            <p>
              If you are experiencing severe symptoms, diabetic ketoacidosis, extreme lethargy, confusion, or abnormally high/low blood glucose levels, seek immediate emergency medical care or visit the nearest emergency healthcare facility.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">3. Non-Clinical Model Nature</h2>
            <p>
              DiaPredict relies on machine learning models (XGBoost classification pipelines). While these models achieve high statistical benchmark accuracy on dataset evaluation splits, real-world biological variations require professional clinical diagnostic testing (such as oral glucose tolerance tests and laboratory HbA1c panels).
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
