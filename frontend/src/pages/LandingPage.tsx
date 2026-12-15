import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  ClipboardCheck, 
  HeartPulse, 
  TrendingUp, 
  UserPlus, 
  FileEdit, 
  ShieldCheck, 
  Compass, 
  Activity,
  Heart,
  Scale,
  Droplet,
  Sparkles,
  Apple
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-slate-900 to-slate-950 text-white py-20 lg:py-28">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem]" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Healthcare Risk Evaluation & Insights</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
              Understand Your Diabetes Risk. <br className="hidden sm:inline" />
              <span className="text-blue-400">Take the Next Step Toward Better Health.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              DiaPredict helps you understand your diabetes risk using your health information and provides simple insights to support healthier everyday choices.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to={isAuthenticated ? "/assessment" : "/register"}
                className="btn-primary py-3.5 px-8 text-sm font-semibold shadow-lg shadow-blue-600/30 w-full sm:w-auto inline-flex items-center justify-center gap-2"
              >
                <span>Check My Diabetes Risk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="btn-secondary py-3.5 px-8 text-sm font-semibold bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-white w-full sm:w-auto"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Section 1: A Simple Way to Understand Your Health */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              A Simple Way to Understand Your Health
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
              Clear, step-by-step risk evaluation designed to make health management simple and accessible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Assess */}
            <div className="custom-card p-6 sm:p-8 space-y-4 border-t-4 border-t-blue-600">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">1. Assess</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Enter your basic health and lifestyle information.
              </p>
            </div>

            {/* Card 2: Understand */}
            <div className="custom-card p-6 sm:p-8 space-y-4 border-t-4 border-t-blue-600">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">2. Understand</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Receive a personalized diabetes risk assessment and view your key health metrics.
              </p>
            </div>

            {/* Card 3: Track */}
            <div className="custom-card p-6 sm:p-8 space-y-4 border-t-4 border-t-blue-600">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">3. Track</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Save your assessments, monitor changes over time, and download your reports.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: How DiaPredict Works */}
        <section id="how-it-works" className="py-16 sm:py-24 bg-white border-y border-slate-200/80 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                How DiaPredict Works
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
                Four simple steps to get an instant evaluation and personalized health insights.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative">
                <span className="text-3xl font-extrabold text-blue-600/30 block">01</span>
                <h3 className="font-bold text-slate-900 text-base">Create your account</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Set up your secure account profile to save your assessment records.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative">
                <span className="text-3xl font-extrabold text-blue-600/30 block">02</span>
                <h3 className="font-bold text-slate-900 text-base">Enter your health information</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Provide your Body Mass Index, blood glucose, HbA1c, and lifestyle indicators.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative">
                <span className="text-3xl font-extrabold text-blue-600/30 block">03</span>
                <h3 className="font-bold text-slate-900 text-base">Receive your risk assessment</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Get a clear estimated risk classification and statistical probability.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative">
                <span className="text-3xl font-extrabold text-blue-600/30 block">04</span>
                <h3 className="font-bold text-slate-900 text-base">Explore your health insights</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Review personalized wellness guidance and monitor trends over time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Your Health, All in One Place */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Your Health, All in One Place
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Keep your assessment history in one secure place and monitor how your measurements change over time.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="custom-card p-5 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Scale className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">BMI</h4>
              <p className="text-[11px] text-slate-500">Body Mass Index</p>
            </div>

            <div className="custom-card p-5 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Activity className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">HbA1c</h4>
              <p className="text-[11px] text-slate-500">3-Month Glucose Avg</p>
            </div>

            <div className="custom-card p-5 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Droplet className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">Blood Glucose</h4>
              <p className="text-[11px] text-slate-500">Glycemic Level</p>
            </div>

            <div className="custom-card p-5 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <HeartPulse className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">Hypertension</h4>
              <p className="text-[11px] text-slate-500">Blood Pressure History</p>
            </div>

            <div className="custom-card p-5 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">Heart Health</h4>
              <p className="text-[11px] text-slate-500">Cardiovascular History</p>
            </div>

            <div className="custom-card p-5 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs">Smoking Status</h4>
              <p className="text-[11px] text-slate-500">Lifestyle History</p>
            </div>
          </div>
        </section>

        {/* Section 4: Build Healthier Habits (Nutrition Teaser) */}
        <section className="py-16 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto border border-blue-400/20">
              <Apple className="w-6 h-6" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Build Healthier Habits
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Explore general nutrition and lifestyle guidance designed to support healthier everyday choices.
            </p>
            <div className="pt-2">
              <Link
                to="/nutrition"
                className="btn-primary py-3 px-8 text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Explore Health Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
