import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Download, 
  TrendingUp, 
  ClipboardCheck, 
  Activity, 
  Menu, 
  ArrowLeft,
  Info,
  ShieldAlert,
  Heart,
  AlertCircle
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { AssessmentRecord } from '../types';
import { formatProbability } from '../utils/format';
import api from '../services/api';

export const ResultPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [assessment, setAssessment] = useState<AssessmentRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fetchResult = async () => {
      if (!id) {
        setError('Invalid assessment ID.');
        setLoading(false);
        return;
      }
      try {
        const res = await api.get<AssessmentRecord>(`/assessment/${id}`);
        setAssessment(res.data);
      } catch (err: any) {
        if (err.response?.status === 404) {
          setError('Assessment record not found or access denied.');
        } else {
          setError('Unable to load this assessment.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  const handleDownloadPDF = async () => {
    if (!assessment) return;
    setDownloading(true);
    try {
      const response = await api.get(`/reports/${assessment.id}/download`, {
        responseType: 'blob',
      });
      
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `diapredict_risk_report_${assessment.id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to download PDF report. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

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

  // Safe variables for rendering
  const riskLevelText = typeof assessment?.risk_level === 'string' ? assessment.risk_level : 'Lower Estimated Risk';
  const riskLevelDisplayLower = riskLevelText.toLowerCase();
  const probVal = typeof assessment?.probability_or_confidence === 'number' 
    ? assessment.probability_or_confidence 
    : (typeof assessment?.estimated_diabetes_probability === 'number' ? assessment.estimated_diabetes_probability : 0);
  const formattedProb = formatProbability(probVal);

  const bmiVal = assessment?.bmi ?? 0;
  const hba1cVal = assessment?.HbA1c_level ?? 0;
  const glucoseVal = assessment?.blood_glucose_level ?? 0;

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

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl w-full mx-auto space-y-6">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Your Diabetes Risk Assessment
              </h1>
              <p className="text-xs text-slate-500">
                Evaluation results generated on {assessment?.created_at ? new Date(assessment.created_at).toLocaleDateString() : 'Recent'}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="py-20 flex justify-center items-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs text-slate-500 font-medium">Loading your assessment...</p>
              </div>
            </div>
          ) : error || !assessment ? (
            <div className="custom-card p-8 text-center space-y-4 border-rose-200">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">{error || 'Unable to display this assessment.'}</h3>
                <p className="text-xs text-slate-500">The assessment record could not be loaded or accessed.</p>
              </div>
              <div>
                <Link to="/dashboard" className="btn-primary py-2.5 px-6 text-xs inline-block">
                  Back to Dashboard
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Primary Result Card */}
              <div className="custom-card p-6 sm:p-8 space-y-6 bg-gradient-to-b from-blue-50/40 via-white to-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Estimated Diabetes Risk
                    </span>
                    <div>
                      <span className={`inline-block px-4 py-1.5 rounded-full text-base font-extrabold border ${getRiskBadgeStyle(riskLevelText)}`}>
                        {riskLevelText}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-left sm:text-right shadow-sm">
                    <span className="text-xs text-slate-500 font-medium block">Estimated Diabetes Probability</span>
                    <span className="text-xl font-extrabold text-slate-900">
                      {formattedProb}
                    </span>
                  </div>
                </div>

                {/* Explanation Note */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 italic">
                  Estimated diabetes probability is the model's statistical estimate based on the information provided. It is not a medical diagnosis.
                </div>

                {/* Plain-Language Explanation */}
                <div className="space-y-3">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-600" />
                    <span>Understanding Your Result</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Based on your submitted health measurements, the risk assessment indicates a <strong>{riskLevelDisplayLower}</strong> with an estimated diabetes probability of <strong>{formattedProb}</strong>.
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    This evaluation synthesizes glycemic markers (HbA1c: {hba1cVal}%, Blood Glucose: {glucoseVal} mg/dL), body mass index ({bmiVal} kg/m²), and recorded lifestyle background.
                  </p>
                </div>

                {/* General Wellness Guidance */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-emerald-600" />
                    <span>General Wellness Guidance</span>
                  </h3>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-5">
                    <li>Maintain a nutrient-dense diet rich in vegetables, legumes, and whole fiber-rich grains.</li>
                    <li>Engage in 150+ minutes of moderate aerobic exercise per week.</li>
                    <li>Schedule regular routine wellness checks with your primary care provider.</li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    disabled={downloading}
                    className="btn-primary py-2.5 px-5 text-xs shadow-md shadow-blue-500/20"
                  >
                    <Download className="w-4 h-4" />
                    <span>{downloading ? 'Generating PDF...' : 'Download PDF Report'}</span>
                  </button>

                  <Link to="/analysis" className="btn-secondary py-2.5 px-5 text-xs">
                    <TrendingUp className="w-4 h-4 text-slate-600" />
                    <span>View Health Insights</span>
                  </Link>

                  <Link to="/assessment" className="btn-secondary py-2.5 px-5 text-xs">
                    <ClipboardCheck className="w-4 h-4 text-slate-600" />
                    <span>Take Another Assessment</span>
                  </Link>
                </div>
              </div>

              {/* Submitted Health Measurements Table */}
              <div className="custom-card p-6 space-y-4">
                <h3 className="text-base font-bold text-slate-900">Your Measurements</h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                        <th className="p-3">Measurement</th>
                        <th className="p-3">Your Value</th>
                        <th className="p-3">Reference Category</th>
                        <th className="p-3">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">BMI (Body Mass Index)</td>
                        <td className="p-3 text-slate-900 font-bold">{bmiVal} kg/m²</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${bmiVal < 25 ? 'bg-emerald-50 text-emerald-700' : (bmiVal < 30 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700')}`}>
                            {bmiVal < 18.5 ? 'Underweight' : (bmiVal < 25 ? 'Normal Range' : (bmiVal < 30 ? 'Overweight' : 'Obese Range'))}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500">Body weight relative to height</td>
                      </tr>

                      <tr>
                        <td className="p-3 font-semibold text-slate-800">HbA1c Level</td>
                        <td className="p-3 text-slate-900 font-bold">{hba1cVal} %</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${hba1cVal < 5.7 ? 'bg-emerald-50 text-emerald-700' : (hba1cVal < 6.5 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700')}`}>
                            {hba1cVal < 5.7 ? 'Within Reference' : (hba1cVal < 6.5 ? 'Monitor Range' : 'Higher Than Typical')}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500">Average blood sugar over 2–3 months</td>
                      </tr>

                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Blood Glucose Level</td>
                        <td className="p-3 text-slate-900 font-bold">{glucoseVal} mg/dL</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${glucoseVal < 100 ? 'bg-emerald-50 text-emerald-700' : (glucoseVal < 140 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700')}`}>
                            {glucoseVal < 100 ? 'Normal Fasting' : (glucoseVal < 140 ? 'Moderate' : 'Elevated Range')}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500">Current blood glucose reading</td>
                      </tr>

                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Hypertension Status</td>
                        <td className="p-3 text-slate-900">{assessment.hypertension === 1 ? 'Yes' : 'No'}</td>
                        <td className="p-3 text-slate-500">Medical History</td>
                        <td className="p-3 text-slate-500">Diagnosed high blood pressure</td>
                      </tr>

                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Heart Disease History</td>
                        <td className="p-3 text-slate-900">{assessment.heart_disease === 1 ? 'Yes' : 'No'}</td>
                        <td className="p-3 text-slate-500">Medical History</td>
                        <td className="p-3 text-slate-500">Diagnosed cardiovascular disease</td>
                      </tr>

                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Smoking Status</td>
                        <td className="p-3 text-slate-900 capitalize">{typeof assessment.smoking_history === 'string' ? assessment.smoking_history : 'never'}</td>
                        <td className="p-3 text-slate-500">Lifestyle Record</td>
                        <td className="p-3 text-slate-500">Recorded tobacco exposure</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Compact Important Notice Card */}
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/60 text-blue-900 text-xs flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Important Notice:</strong>
                  <p className="mt-0.5 text-slate-600 leading-relaxed">
                    This result is an ML-based risk estimate for educational purposes and is not a diagnosis. Please consult a qualified healthcare professional for medical advice.
                  </p>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
