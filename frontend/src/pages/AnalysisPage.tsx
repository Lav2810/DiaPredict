import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Activity, 
  HeartPulse, 
  Calendar, 
  Info, 
  Menu,
  LineChart as LineChartIcon,
  CheckCircle2,
  AlertTriangle,
  Heart
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { Sidebar } from '../components/Sidebar';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { AnalysisData } from '../types';
import { formatProbability } from '../utils/format';
import api from '../services/api';

export const AnalysisPage: React.FC = () => {
  const [data, setData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get<AnalysisData>('/analysis');
        setData(res.data);
      } catch (err) {
        console.error("Failed to load health insights:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, []);

  const hasMultipleAssessments = data && data.trends && data.trends.length > 1;

  // Determine areas to maintain vs monitor based on actual user data
  const latest = data?.latest;
  const areasToMaintain: string[] = [];
  const areasToMonitor: string[] = [];

  if (latest) {
    if (latest.bmi < 25) {
      areasToMaintain.push(`BMI (${latest.bmi} kg/m²) is within normal healthy range.`);
    } else {
      areasToMonitor.push(`BMI (${latest.bmi} kg/m²) is above optimal range.`);
    }

    if (latest.hba1c < 5.7) {
      areasToMaintain.push(`HbA1c (${latest.hba1c}%) is within normal reference range.`);
    } else {
      areasToMonitor.push(`HbA1c (${latest.hba1c}%) is elevated or in monitor range.`);
    }

    if (latest.blood_glucose < 100) {
      areasToMaintain.push(`Fasting Blood Glucose (${latest.blood_glucose} mg/dL) is within normal range.`);
    } else {
      areasToMonitor.push(`Blood Glucose (${latest.blood_glucose} mg/dL) is elevated above 100 mg/dL.`);
    }

    if (latest.hypertension === 0) {
      areasToMaintain.push("No history of hypertension recorded.");
    } else {
      areasToMonitor.push("Recorded history of hypertension requires ongoing management.");
    }

    if (latest.heart_disease === 0) {
      areasToMaintain.push("No history of heart disease recorded.");
    } else {
      areasToMonitor.push("Recorded history of heart disease requiring regular physician follow-up.");
    }

    if (latest.smoking_history === 'never') {
      areasToMaintain.push("Non-smoker status supports optimal vascular and metabolic health.");
    } else if (latest.smoking_history === 'former') {
      areasToMaintain.push("Former smoking status — continued abstinence protects cardiovascular health.");
    } else {
      areasToMonitor.push(`Tobacco exposure status (${latest.smoking_history}) increases metabolic load.`);
    }
  }

  const getRiskBadgeStyle = (risk?: string) => {
    if (risk === 'Lower Estimated Risk') return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    if (risk === 'Moderate Estimated Risk') return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-rose-100 text-rose-800 border-rose-300';
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header Bar */}
        <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <span className="font-bold text-sm">DiaPredict</span>
          </div>
          <button onClick={() => setMobileOpen(true)} className="p-1 rounded bg-slate-800">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Health Insights
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Personalized interpretation of your recorded assessment data and historical progress trends.
            </p>
          </div>

          <MedicalDisclaimer variant="compact" />

          {loading ? (
            <div className="py-20 flex justify-center items-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs text-slate-500 font-medium">Analyzing your personal health records...</p>
              </div>
            </div>
          ) : !data || !data.has_data || !latest ? (
            <div className="custom-card p-12 text-center max-w-xl mx-auto my-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <TrendingUp className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Assessment Data Available</h3>
              <p className="text-xs text-slate-500">
                Complete your first health assessment to view your personalized health snapshot and progress insights.
              </p>
              <Link to="/assessment" className="btn-primary py-2.5 px-6 text-xs inline-block">
                Start First Assessment
              </Link>
            </div>
          ) : (
            <>
              {/* Your Health Snapshot Summary (Requirement 4) */}
              <div className="custom-card p-6 space-y-6 bg-gradient-to-br from-blue-50/40 via-white to-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">Your Health Snapshot</h2>
                    <p className="text-xs text-slate-500">
                      Latest assessment recorded on {new Date(latest.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="space-y-0.5">
                      <span className="text-[11px] text-slate-500 font-medium block">Overall Risk</span>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold border ${getRiskBadgeStyle(latest.risk_level)}`}>
                        {latest.risk_level}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-slate-200 text-right shadow-sm">
                      <span className="text-[10px] text-slate-500 font-medium block">Diabetes Probability</span>
                      <span className="text-base font-extrabold text-slate-900">
                        {formatProbability(latest.probability)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Previous Assessment Comparison */}
                {data.previous && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-2">
                    <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>Comparison with Previous Assessment ({new Date(data.previous.created_at).toLocaleDateString()})</span>
                    </h4>
                    <div className="grid grid-cols-3 gap-3 text-center pt-1">
                      <div className="p-2 rounded bg-white border border-slate-200">
                        <span className="text-[10px] text-slate-500 block">BMI Change</span>
                        <span className="font-bold text-slate-800">
                          {data.previous.bmi} → {latest.bmi} kg/m²
                        </span>
                      </div>
                      <div className="p-2 rounded bg-white border border-slate-200">
                        <span className="text-[10px] text-slate-500 block">HbA1c Change</span>
                        <span className="font-bold text-slate-800">
                          {data.previous.hba1c}% → {latest.hba1c}%
                        </span>
                      </div>
                      <div className="p-2 rounded bg-white border border-slate-200">
                        <span className="text-[10px] text-slate-500 block">Glucose Change</span>
                        <span className="font-bold text-slate-800">
                          {data.previous.blood_glucose} → {latest.blood_glucose} mg/dL
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Key Metrics Overview Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">BMI</span>
                    <span className="text-base font-extrabold text-slate-900 block my-0.5">{latest.bmi}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${latest.bmi < 25 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {latest.bmi < 25 ? 'Normal' : 'Elevated'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">HbA1c</span>
                    <span className="text-base font-extrabold text-slate-900 block my-0.5">{latest.hba1c}%</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${latest.hba1c < 5.7 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {latest.hba1c < 5.7 ? 'Normal' : 'Monitor'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Glucose</span>
                    <span className="text-base font-extrabold text-slate-900 block my-0.5">{latest.blood_glucose}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${latest.blood_glucose < 100 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {latest.blood_glucose < 100 ? 'Normal' : 'Elevated'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Hypertension</span>
                    <span className="text-base font-extrabold text-slate-900 block my-0.5">{latest.hypertension === 1 ? 'Yes' : 'No'}</span>
                    <span className="text-[10px] font-medium text-slate-500">History</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Heart Disease</span>
                    <span className="text-base font-extrabold text-slate-900 block my-0.5">{latest.heart_disease === 1 ? 'Yes' : 'No'}</span>
                    <span className="text-[10px] font-medium text-slate-500">History</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Smoking</span>
                    <span className="text-xs font-extrabold text-slate-900 block my-0.5 capitalize truncate">{latest.smoking_history}</span>
                    <span className="text-[10px] font-medium text-slate-500">Lifestyle</span>
                  </div>
                </div>
              </div>

              {/* Areas to Maintain vs Areas to Monitor (Requirement 4) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Areas to Maintain Card */}
                <div className="custom-card p-6 space-y-4 border-t-4 border-t-emerald-500">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-slate-900 text-base">Areas to Maintain</h3>
                  </div>
                  {areasToMaintain.length > 0 ? (
                    <ul className="space-y-2 text-xs text-slate-700">
                      {areasToMaintain.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500 italic">No specific green baseline indicators noted.</p>
                  )}
                </div>

                {/* Areas to Monitor Card */}
                <div className="custom-card p-6 space-y-4 border-t-4 border-t-amber-500">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    <h3 className="font-bold text-slate-900 text-base">Areas to Monitor</h3>
                  </div>
                  {areasToMonitor.length > 0 ? (
                    <ul className="space-y-2 text-xs text-slate-700">
                      {areasToMonitor.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-600">All submitted measurements are currently within optimal healthy baseline ranges.</p>
                  )}
                </div>
              </div>

              {/* Personalized Wellness Suggestions */}
              <div className="custom-card p-6 space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Heart className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-slate-900 text-base">Personalized General Wellness Suggestions</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                    <strong className="text-slate-900 block font-semibold">1. Dietary Balance</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Prioritize non-starchy vegetables, legumes, and whole complex grains to reduce blood glucose glycemic swings.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                    <strong className="text-slate-900 block font-semibold">2. Physical Exercise</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Aim for 150 minutes of weekly moderate aerobic activity (e.g. brisk walking) to improve peripheral insulin sensitivity.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                    <strong className="text-slate-900 block font-semibold">3. Regular Check-ups</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Share your recorded measurement trends with your physician during routine preventive health checkups.
                    </p>
                  </div>
                </div>
              </div>

              {/* Historical Health Trend Charts (Recharts) */}
              <div className="custom-card p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                      <LineChartIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900">Historical Health Trends</h2>
                      <p className="text-xs text-slate-500">Track changes across your recorded assessment history</p>
                    </div>
                  </div>

                  {!hasMultipleAssessments && (
                    <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">
                      1 Assessment Recorded
                    </span>
                  )}
                </div>

                {!hasMultipleAssessments ? (
                  <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
                    <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
                    <p className="text-sm font-semibold text-slate-700">
                      Complete additional assessments to start tracking your historical progress.
                    </p>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      Trend visualization charts activate automatically when you record 2 or more health assessments.
                    </p>
                    <Link to="/assessment" className="btn-primary py-2 px-5 text-xs inline-block mt-2">
                      Take Second Assessment
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Glucose & HbA1c Trend */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Blood Glucose & HbA1c Progression
                      </h4>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={data.trends} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748B' }} />
                            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#64748B' }} domain={['dataMin - 10', 'dataMax + 10']} />
                            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#64748B' }} domain={[3, 14]} />
                            <Tooltip contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px' }} />
                            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                            <Line yAxisId="left" type="monotone" dataKey="blood_glucose" name="Blood Glucose (mg/dL)" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4 }} />
                            <Line yAxisId="right" type="monotone" dataKey="hba1c" name="HbA1c Level (%)" stroke="#0F766E" strokeWidth={2.5} dot={{ r: 4 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* BMI Trend */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Body Mass Index (BMI) Trend
                      </h4>
                      <div className="h-56 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={data.trends} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748B' }} />
                            <YAxis tick={{ fontSize: 11, fill: '#64748B' }} domain={['dataMin - 2', 'dataMax + 2']} />
                            <Tooltip contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px' }} />
                            <Line type="monotone" dataKey="bmi" name="BMI (kg/m²)" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
