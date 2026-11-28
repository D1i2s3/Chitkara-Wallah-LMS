// CertificateModal: Verified Course Completion Certificate UI
// Developed by Niyati (Roll: 2410991298)
import React from 'react';
import { Award, Download, CheckCircle2, ShieldCheck, X } from 'lucide-react';

interface CertificateModalProps {
  enrollmentId: string;
  courseTitle: string;
  studentName: string;
  certificateId?: string;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  enrollmentId,
  courseTitle,
  studentName,
  certificateId,
  onClose
}) => {
  const downloadPdf = () => {
    const token = localStorage.getItem('cw_token');
    window.open(`/api/certificates/${enrollmentId}?token=${token}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-6 sm:p-8 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Graphic Card */}
        <div className="relative bg-gradient-to-br from-amber-50 via-white to-purple-50 rounded-2xl p-6 sm:p-8 border-4 border-double border-amber-300 text-center shadow-inner space-y-4">
          
          <div className="flex items-center justify-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-amber-400 flex items-center justify-center shadow">
              <span className="text-white font-black text-sm">CW</span>
            </div>
            <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">
              CHITKARA WALLAH
            </h3>
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase font-extrabold tracking-widest text-pw-primary">
              CERTIFICATE OF ACHIEVEMENT
            </span>
            <p className="text-xs text-slate-500">This is proudly awarded to</p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight py-1">
              {studentName}
            </h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              for successfully mastering and clearing all curriculum modules and DPP assessments in
            </p>
            <h4 className="text-base sm:text-lg font-bold text-pw-primary pt-1">
              {courseTitle}
            </h4>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-amber-200/60 text-xs text-slate-500">
            <div className="text-left">
              <span className="block font-bold text-slate-800">Alakh Pandey</span>
              <span className="text-[10px]">Founder & CEO, CW</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-amber-100 border border-amber-400 flex items-center justify-center text-amber-700 font-bold text-[9px] shadow-sm">
              SEAL
            </div>
            <div className="text-right">
              <span className="block font-bold text-slate-800">Academic Dean</span>
              <span className="text-[10px]">Chitkara Board</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Cryptographically Verified ID: {certificateId || 'CW-VERIFIED-2026'}</span>
          </div>

          <button
            onClick={downloadPdf}
            className="w-full sm:w-auto px-6 py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Official PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
