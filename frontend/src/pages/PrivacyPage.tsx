import React from 'react';
import { Lock } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 py-10 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy & Data Security
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            How your assessment records and personal data are protected within DiaPredict.
          </p>
        </div>

        <div className="custom-card p-6 sm:p-8 space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-900 space-y-1">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-600" />
              <span>Local Deployment Privacy Architecture</span>
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              DiaPredict is configured for local data isolation. All user profile records, password hashes, and risk assessments are stored within your local SQLite database instance.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">1. Data Storage & Isolation</h2>
            <p>
              Each user's assessment history is associated exclusively with their unique account ID using secure JSON Web Token (JWT) authorization header validation.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">2. Password Security</h2>
            <p>
              Passwords are hashed using industry-standard bcrypt encryption prior to storage in the database. Plaintext passwords are never logged or stored.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
