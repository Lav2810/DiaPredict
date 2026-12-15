import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ClipboardCheck, 
  User, 
  HeartPulse, 
  Activity, 
  HelpCircle, 
  AlertCircle,
  Menu,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from '../components/Sidebar';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { AssessmentInput } from '../types';
import api from '../services/api';

export const AssessmentPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [formData, setFormData] = useState<AssessmentInput>({
    gender: user?.gender || 'Female',
    age: user?.age || 45,
    hypertension: 0,
    heart_disease: 0,
    smoking_history: 'never',
    bmi: 24.5,
    HbA1c_level: 5.5,
    blood_glucose_level: 110,
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof AssessmentInput, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Input Validation
    if (formData.age < 1 || formData.age > 120) {
      setError('Please enter a valid age between 1 and 120.');
      return;
    }

    if (formData.bmi < 10.0 || formData.bmi > 80.0) {
      setError('Please enter a realistic BMI value (10.0 - 80.0 kg/m²).');
      return;
    }

    if (formData.HbA1c_level < 3.0 || formData.HbA1c_level > 15.0) {
      setError('Please enter a valid HbA1c level between 3.0% and 15.0%.');
      return;
    }

    if (formData.blood_glucose_level < 50 || formData.blood_glucose_level > 500) {
      setError('Please enter a valid blood glucose level between 50 and 500 mg/dL.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/assessment/predict', formData);
      const newAssessment = res.data;
      navigate(`/assessment/result/${newAssessment.id}`);
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Assessment failed. Please check your inputs and try again.';
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Header */}
        <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <span className="font-bold text-sm">DiaPredict</span>
          </div>
          <button onClick={() => setMobileOpen(true)} className="p-1 rounded bg-slate-800">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl w-full mx-auto space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Check Your Diabetes Risk
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Enter your latest health information to receive an ML-based health assessment.
            </p>
          </div>

          <MedicalDisclaimer variant="card" />

          {error && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Personal Information */}
            <div className="custom-card p-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">1. Personal Information</h2>
                  <p className="text-[11px] text-slate-500">Basic demographic markers</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Gender <span className="text-rose-500">*</span></label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className="input-field"
                    required
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                  <p className="text-[11px] text-slate-400 mt-1">Select your administrative/biological gender</p>
                </div>

                <div>
                  <label className="input-label">Age (Years) <span className="text-rose-500">*</span></label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleChange('age', Number(e.target.value))}
                      min="1"
                      max="120"
                      className="input-field pl-11"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Current age in years</p>
                </div>
              </div>
            </div>

            {/* Section 2: Medical & Lifestyle History */}
            <div className="custom-card p-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">2. Medical & Lifestyle History</h2>
                  <p className="text-[11px] text-slate-500">Medical background and tobacco history</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="input-label">Do you have hypertension? <span className="text-rose-500">*</span></label>
                  <select
                    value={formData.hypertension}
                    onChange={(e) => handleChange('hypertension', Number(e.target.value))}
                    className="input-field"
                  >
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                  <p className="text-[11px] text-slate-400 mt-1">Diagnosed high blood pressure</p>
                </div>

                <div>
                  <label className="input-label">Do you have a history of heart disease? <span className="text-rose-500">*</span></label>
                  <select
                    value={formData.heart_disease}
                    onChange={(e) => handleChange('heart_disease', Number(e.target.value))}
                    className="input-field"
                  >
                    <option value={0}>No</option>
                    <option value={1}>Yes</option>
                  </select>
                  <p className="text-[11px] text-slate-400 mt-1">Diagnosed cardiovascular condition</p>
                </div>

                <div>
                  <label className="input-label">Smoking status <span className="text-rose-500">*</span></label>
                  <select
                    value={formData.smoking_history}
                    onChange={(e) => handleChange('smoking_history', e.target.value)}
                    className="input-field"
                  >
                    <option value="never">Never smoked</option>
                    <option value="No Info">No Info / Unknown</option>
                    <option value="current">Current smoker</option>
                    <option value="former">Former smoker</option>
                    <option value="ever">Ever smoked</option>
                    <option value="not current">Not current smoker</option>
                  </select>
                  <p className="text-[11px] text-slate-400 mt-1">Select your tobacco exposure status</p>
                </div>
              </div>
            </div>

            {/* Section 3: Body Measurement */}
            <div className="custom-card p-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">3. Body Measurement</h2>
                  <p className="text-[11px] text-slate-500">Weight-to-height index</p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    BMI (Body Mass Index) <span className="text-rose-500">*</span>
                  </label>
                  <div title="BMI = weight (kg) / [height (m)]²" className="text-slate-400 cursor-help">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="relative">
                  <Activity className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="number"
                    step="0.1"
                    value={formData.bmi}
                    onChange={(e) => handleChange('bmi', Number(e.target.value))}
                    placeholder="Enter your BMI in kg/m²"
                    className="input-field pl-11"
                    required
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Enter your BMI in kg/m² (Healthy reference: 18.5 – 24.9 kg/m²)
                </p>
              </div>
            </div>

            {/* Section 4: Blood Measurements */}
            <div className="custom-card p-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                  <ClipboardCheck className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">4. Blood Measurements</h2>
                  <p className="text-[11px] text-slate-500">Glycemic laboratory readings</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="input-label">
                    HbA1c level <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <ClipboardCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="number"
                      step="0.1"
                      value={formData.HbA1c_level}
                      onChange={(e) => handleChange('HbA1c_level', Number(e.target.value))}
                      placeholder="e.g. 5.5"
                      className="input-field pl-11"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Enter your HbA1c measurement in % (Normal: &lt;5.7%)
                  </p>
                </div>

                <div>
                  <label className="input-label">
                    Blood glucose level <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Activity className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="number"
                      step="1"
                      value={formData.blood_glucose_level}
                      onChange={(e) => handleChange('blood_glucose_level', Number(e.target.value))}
                      placeholder="e.g. 110"
                      className="input-field pl-11"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Enter your blood glucose level in mg/dL (Normal fasting: &lt;100 mg/dL)
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Action Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 text-base font-semibold shadow-lg shadow-blue-500/20"
              >
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Analyzing your health information...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 justify-center">
                    <span>Analyze Risk Assessment</span>
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};
