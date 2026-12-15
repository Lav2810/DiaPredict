import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Download, 
  Activity, 
  Menu,
  Calendar,
  Search
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { AssessmentRecord } from '../types';
import { formatProbability } from '../utils/format';
import api from '../services/api';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get<AssessmentRecord[]>('/assessment/history');
        setReports(res.data);
      } catch (err) {
        console.error("Failed to load PDF reports history:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const handleDownloadPDF = async (assessmentId: number) => {
    setDownloadingId(assessmentId);
    try {
      const response = await api.get(`/reports/${assessmentId}/download`, {
        responseType: 'blob',
      });
      
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `diapredict_risk_report_${assessmentId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to download PDF report. Please try again.');
    } finally {
      setDownloadingId(null);
    }
  };

  const filteredReports = reports.filter((item) => 
    item.risk_level.toLowerCase().includes(searchTerm.toLowerCase()) ||
    new Date(item.created_at).toLocaleDateString().includes(searchTerm)
  );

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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                PDF Assessment Reports
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                View and download formal PDF summaries for all your recorded assessments.
              </p>
            </div>

            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search reports..."
                className="input-field pl-11 py-2 text-xs"
              />
            </div>
          </div>

          <MedicalDisclaimer variant="compact" />

          {loading ? (
            <div className="py-20 flex justify-center items-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs text-slate-500 font-medium">Fetching PDF reports history...</p>
              </div>
            </div>
          ) : reports.length === 0 ? (
            <div className="custom-card p-12 text-center max-w-xl mx-auto my-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Assessment Reports Found</h3>
              <p className="text-xs text-slate-500">
                Complete a diabetes risk assessment to generate your first downloadable PDF report.
              </p>
            </div>
          ) : (
            <div className="custom-card p-6 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                      <th className="p-3">Report ID</th>
                      <th className="p-3">Date Recorded</th>
                      <th className="p-3">Estimated Risk</th>
                      <th className="p-3">Estimated Probability</th>
                      <th className="p-3">Key Markers (BMI / Glucose)</th>
                      <th className="p-3">Download Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredReports.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3 font-bold text-slate-900">#{item.id}</td>
                        <td className="p-3 text-slate-700">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{new Date(item.created_at).toLocaleDateString()}</span>
                          </span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${getRiskBadgeStyle(item.risk_level)}`}>
                            {item.risk_level}
                          </span>
                        </td>
                        <td className="p-3 font-bold text-slate-900">
                          {formatProbability(item.probability_or_confidence)}
                        </td>
                        <td className="p-3 text-slate-600">
                          {item.bmi} kg/m² / {item.blood_glucose_level} mg/dL
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => handleDownloadPDF(item.id)}
                            disabled={downloadingId === item.id}
                            className="btn-primary py-1.5 px-3 text-[11px] gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{downloadingId === item.id ? 'Downloading...' : 'PDF Report'}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
