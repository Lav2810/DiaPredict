import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ClipboardCheck, 
  TrendingUp, 
  Activity, 
  Plus, 
  ArrowRight,
  Menu,
  Clock,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { useAuth } from '../context/AuthContext';
import { DashboardSummary, AssessmentRecord } from '../types';
import { formatProbability } from '../utils/format';
import api from '../services/api';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<DashboardSummary>('/dashboard');
      setData(res.data);
    } catch (err: any) {
      console.error('Failed to load dashboard:', err);
      const msg = err.response?.data?.detail || 'Unable to load your dashboard right now.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const getRiskBadgeStyle = (risk?: string) => {
    if (!risk) return 'bg-slate-100 text-slate-700 border-slate-300';
    if (risk.includes('Lower')) {
      return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    }
    if (risk.includes('Moderate')) {
      return 'bg-amber-100 text-amber-800 border-amber-300';
    }
    return 'bg-rose-100 text-rose-800 border-rose-300';
  };

  // Safe extractors for potential nested vs flat structures
  const latest: AssessmentRecord | null = data?.latest_assessment || null;
  const history: AssessmentRecord[] = Array.isArray(data?.history) ? data.history : [];

  const getBmiValue = (item: any): string => {
    if (!item) return '-';
    if (typeof item.bmi === 'number') return `${item.bmi} kg/m²`;
    if (typeof item.bmi === 'object' && item.bmi !== null) return `${item.bmi.value || '-'} kg/m²`;
    return `${item.bmi || '-'} kg/m²`;
  };

  const getHba1cValue = (item: any): string => {
    if (!item) return '-';
    if (typeof item.HbA1c_level === 'number') return `${item.HbA1c_level}%`;
    if (typeof item.hba1c === 'number') return `${item.hba1c}%`;
    if (typeof item.hba1c === 'object' && item.hba1c !== null) return `${item.hba1c.value || '-'}%`;
    return `${item.HbA1c_level || item.hba1c || '-'}%`;
  };

  const getGlucoseValue = (item: any): string => {
    if (!item) return '-';
    if (typeof item.blood_glucose_level === 'number') return `${item.blood_glucose_level} mg/dL`;
    if (typeof item.blood_glucose === 'number') return `${item.blood_glucose} mg/dL`;
    if (typeof item.blood_glucose === 'object' && item.blood_glucose !== null) return `${item.blood_glucose.value || '-'} mg/dL`;
    return `${item.blood_glucose_level || item.blood_glucose || '-'} mg/dL`;
  };

  const getProbValue = (item: any): number | undefined => {
    if (!item) return undefined;
    if (typeof item.estimated_diabetes_probability === 'number') return item.estimated_diabetes_probability;
    if (typeof item.probability_or_confidence === 'number') return item.probability_or_confidence;
    if (typeof item.confidence === 'number') return item.confidence > 1 ? item.confidence / 100 : item.confidence;
    return undefined;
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
          {/* Welcome Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Welcome to DiaPredict, {user?.full_name || 'User'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Overview of your personal health assessments and risk evaluations.
              </p>
            </div>

            <Link
              to="/assessment"
              className="btn-primary py-2.5 px-5 text-xs font-semibold shadow-md shadow-blue-500/20 inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Check My Health</span>
            </Link>
          </div>

          <MedicalDisclaimer variant="compact" />

          {/* Loading State */}
          {loading ? (
            <div className="py-20 flex justify-center items-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs text-slate-500 font-medium">Loading your health dashboard...</p>
              </div>
            </div>
          ) : error ? (
            /* Error State */
            <div className="custom-card p-8 text-center max-w-md mx-auto my-8 space-y-4 border-rose-200">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Unable to load your dashboard right now.</h3>
                <p className="text-xs text-slate-500">{error}</p>
              </div>
              <button
                onClick={fetchDashboard}
                className="btn-primary py-2 px-5 text-xs inline-flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Try Again</span>
              </button>
            </div>
          ) : !data || !data.has_assessment || !latest ? (
            /* Empty State for New Users */
            <div className="custom-card p-8 sm:p-12 text-center max-w-2xl mx-auto my-8 space-y-5">
              <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
                <ClipboardCheck className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-slate-900">You haven't completed a health assessment yet.</h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                  Start your first assessment by entering your basic health and lifestyle measurements to receive an instant risk evaluation.
                </p>
              </div>
              <div>
                <Link to="/assessment" className="btn-primary py-3 px-8 text-sm font-semibold inline-flex items-center gap-2">
                  <span>Check My Health →</span>
                </Link>
              </div>
            </div>
          ) : (
            /* Active User Dashboard View */
            <div className="space-y-6">
              {/* Top Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Latest Risk Card */}
                <div className="custom-card p-6 space-y-3 bg-gradient-to-br from-blue-50/50 via-white to-white">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Latest Estimated Risk
                  </span>
                  <div>
                    <span className={`inline-block px-3.5 py-1 rounded-full text-sm font-extrabold border ${getRiskBadgeStyle(latest.risk_level)}`}>
                      {latest.risk_level || 'Lower Estimated Risk'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Recorded on {latest.created_at ? new Date(latest.created_at).toLocaleDateString() : 'Recent'}
                  </p>
                </div>

                {/* Estimated Diabetes Probability Card */}
                <div className="custom-card p-6 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Estimated Diabetes Probability
                  </span>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {formatProbability(getProbValue(latest))}
                  </div>
                  <p className="text-[11px] text-slate-500 italic">
                    Statistical estimate based on your submitted inputs
                  </p>
                </div>

                {/* Total Assessments Recorded Card */}
                <div className="custom-card p-6 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Completed Assessments
                  </span>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {data.total_assessments || history.length || 1}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Stored securely in your account
                  </p>
                </div>
              </div>

              {/* Latest Recorded Metrics Card */}
              <div className="custom-card p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-600" />
                    <span>Latest Recorded Health Markers</span>
                  </h3>
                  {latest.id && (
                    <Link to={`/assessment/result/${latest.id}`} className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
                      <span>View Full Assessment</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium block">BMI</span>
                    <span className="text-base font-extrabold text-slate-900">{getBmiValue(latest)}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium block">HbA1c</span>
                    <span className="text-base font-extrabold text-slate-900">{getHba1cValue(latest)}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium block">Blood Glucose</span>
                    <span className="text-base font-extrabold text-slate-900">{getGlucoseValue(latest)}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium block">Hypertension</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {latest.hypertension === 1 || latest.hypertension === 'Yes' ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Recent History Table */}
              <div className="custom-card p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>Recent Assessment History</span>
                  </h3>
                  <Link to="/reports" className="text-xs font-semibold text-blue-600 hover:underline">
                    View All PDF Reports
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                        <th className="p-3">Date</th>
                        <th className="p-3">Estimated Risk</th>
                        <th className="p-3">Diabetes Probability</th>
                        <th className="p-3">BMI</th>
                        <th className="p-3">HbA1c</th>
                        <th className="p-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {history.slice(0, 5).map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3 font-medium text-slate-900">
                            {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Recent'}
                          </td>
                          <td className="p-3">
                            <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${getRiskBadgeStyle(item.risk_level)}`}>
                              {item.risk_level || 'Lower Estimated Risk'}
                            </span>
                          </td>
                          <td className="p-3 font-bold text-slate-900">
                            {formatProbability(getProbValue(item))}
                          </td>
                          <td className="p-3 text-slate-700">{getBmiValue(item)}</td>
                          <td className="p-3 text-slate-700">{getHba1cValue(item)}</td>
                          <td className="p-3">
                            <Link to={`/assessment/result/${item.id}`} className="text-xs font-semibold text-blue-600 hover:underline">
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
