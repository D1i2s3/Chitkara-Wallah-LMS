// AssignmentModal: Student Homework Submission & Review UI
// Developed by Niyati (Roll: 2410991298)
import React, { useState, useEffect } from 'react';
import { api } from '../../api/client.js';
import { UploadCloud, CheckCircle2, Clock, FileText, Send, Star, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AssignmentModalProps {
  lessonId: string;
  courseId: string;
  title: string;
  instructions?: string;
  onAssignmentSubmitted: () => void;
}

export const AssignmentModal: React.FC<AssignmentModalProps> = ({
  lessonId,
  title,
  instructions,
  onAssignmentSubmitted
}) => {
  const [submissionText, setSubmissionText] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [existingSubmission, setExistingSubmission] = useState<any>(null);

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await api.get(`/assignments/${lessonId}/submission`);
        if (res.data.success && res.data.submission) {
          setExistingSubmission(res.data.submission);
          setSubmissionText(res.data.submission.submissionText);
          setAttachmentUrl(res.data.submission.attachmentUrl || '');
        }
      } catch (err) {
        console.error('Error fetching past submission', err);
      }
    };
    fetchSubmission();
  }, [lessonId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionText.trim()) return;

    setLoading(true);
    try {
      const res = await api.post(`/assignments/${lessonId}/submit`, {
        submissionText,
        attachmentUrl
      });

      if (res.data.success) {
        setExistingSubmission(res.data.submission);
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
        onAssignmentSubmitted();
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Submission error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
        <div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-purple-100 text-pw-primary tracking-wider">
            Practical Coding Assignment
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 mt-1">{title}</h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 font-bold block">Status</span>
          <span
            className={`text-xs font-black uppercase px-2.5 py-0.5 rounded-full ${
              existingSubmission
                ? existingSubmission.status === 'reviewed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {existingSubmission ? existingSubmission.status : 'Pending Submission'}
          </span>
        </div>
      </div>

      {/* Faculty Instructions */}
      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-700 space-y-1">
        <strong className="text-slate-900 block font-bold">Assignment Instructions:</strong>
        <p className="leading-relaxed">
          {instructions ||
            'Implement the module project according to the architecture principles taught in this lecture. Submit your solution code, GitHub repository link, or handwritten problem derivations below.'}
        </p>
      </div>

      {/* Review & Grade Banner if Reviewed */}
      {existingSubmission && existingSubmission.status === 'reviewed' && (
        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-900 flex items-start space-x-3 text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-emerald-950">
              Grade Awarded: {existingSubmission.grade}/100 🏆
            </h4>
            <p className="text-emerald-800">
              <strong>Faculty Feedback:</strong> {existingSubmission.feedback || 'Excellent execution!'}
            </p>
          </div>
        </div>
      )}

      {/* Submission Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Solution Text / Code Submission
          </label>
          <textarea
            rows={6}
            value={submissionText}
            onChange={(e) => setSubmissionText(e.target.value)}
            placeholder="Paste your source code, mathematical proof, or key architectural decisions here..."
            className="w-full p-3 font-mono text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-pw-primary"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Attachment / GitHub / Drive Link (Optional)
          </label>
          <input
            type="url"
            value={attachmentUrl}
            onChange={(e) => setAttachmentUrl(e.target.value)}
            placeholder="https://github.com/your-username/assignment-solution"
            className="w-full px-3 py-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-pw-primary"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2"
          >
            {loading ? (
              <span>Submitting...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{existingSubmission ? 'Resubmit Assignment' : 'Submit Assignment & Unlock Completion'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
