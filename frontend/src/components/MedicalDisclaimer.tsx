import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface DisclaimerProps {
  variant?: 'banner' | 'card' | 'compact';
}

export const MedicalDisclaimer: React.FC<DisclaimerProps> = ({ variant = 'card' }) => {
  if (variant === 'compact') {
    return (
      <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200/60 text-blue-900 text-xs flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="leading-snug text-slate-700">
          <strong className="text-slate-900">Important Notice:</strong> This result is an ML-based risk estimate for educational purposes and is not a medical diagnosis. Please consult a qualified healthcare professional for medical advice.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200/60 text-slate-700 text-xs flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
        <ShieldAlert className="w-4.5 h-4.5" />
      </div>
      <div className="space-y-0.5">
        <h4 className="font-bold text-slate-900 text-xs">Educational Risk Assessment Notice</h4>
        <p className="text-[11px] leading-relaxed text-slate-600">
          DiaPredict provides machine-learning-based risk estimations for educational self-assessment. It does not provide a medical diagnosis or treatment plan. Always consult a qualified healthcare professional regarding any clinical concerns.
        </p>
      </div>
    </div>
  );
};
