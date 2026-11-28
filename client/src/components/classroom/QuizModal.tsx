// QuizModal: Interactive Timed Quiz & Immediate Feedback System
// Developed by Niyati (Roll: 2410991298)
import React, { useState } from 'react';
import { api } from '../../api/client.js';
import { CheckCircle2, XCircle, AlertCircle, Award, ArrowRight, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizQuestion {
  question: string;
  options: string[];
  explanation?: string;
}

interface QuizModalProps {
  lessonId: string;
  courseId: string;
  title: string;
  questions: QuizQuestion[];
  onQuizCompleted: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  lessonId,
  title,
  questions,
  onQuizCompleted
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    passed: boolean;
    feedback: string;
    correctCount: number;
    totalQuestions: number;
  } | null>(null);

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    if (result) return; // Locked after submission
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = async () => {
    if (Object.keys(selectedAnswers).length < questions.length) {
      alert('Please answer all Daily Practice Problems before submitting!');
      return;
    }

    setIsSubmitting(true);
    try {
      const answersPayload = questions.map((_, idx) => ({
        questionIndex: idx,
        selectedOption: selectedAnswers[idx]
      }));

      const res = await api.post(`/quizzes/${lessonId}/attempt`, {
        answers: answersPayload
      });

      if (res.data.success) {
        setResult(res.data);
        if (res.data.passed) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
          onQuizCompleted();
        }
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error submitting quiz');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setResult(null);
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      {/* Quiz Header */}
      <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
        <div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-amber-100 text-amber-800 tracking-wider">
            Daily Practice Problems (DPP)
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 mt-1">{title}</h3>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 font-bold block">Passing Score</span>
          <span className="text-sm font-extrabold text-pw-primary">60% Required</span>
        </div>
      </div>

      {/* Result Card if Submitted */}
      {result && (
        <div
          className={`p-5 rounded-2xl border flex items-center justify-between ${
            result.passed
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center space-x-3">
            {result.passed ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-600 flex-shrink-0" />
            ) : (
              <XCircle className="w-8 h-8 text-rose-600 flex-shrink-0" />
            )}
            <div>
              <h4 className="font-extrabold text-base">
                Score: {result.score}% ({result.correctCount}/{result.totalQuestions} Correct)
              </h4>
              <p className="text-xs mt-0.5 opacity-90">{result.feedback}</p>
            </div>
          </div>

          {!result.passed && (
            <button
              onClick={handleRetry}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry DPP</span>
            </button>
          )}
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const isAnswered = selectedAnswers[qIdx] !== undefined;
          return (
            <div key={qIdx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
              <div className="flex items-start space-x-2">
                <span className="font-extrabold text-xs text-pw-primary bg-purple-100 px-2 py-0.5 rounded-full">
                  Q{qIdx + 1}
                </span>
                <p className="text-sm font-bold text-slate-800 leading-snug">{q.question}</p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selectedAnswers[qIdx] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={result !== null}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center space-x-2 ${
                        isSelected
                          ? 'bg-pw-primary text-white border-pw-primary shadow-sm font-semibold'
                          : 'bg-white hover:bg-purple-50/50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isSelected ? 'bg-white text-pw-primary' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation on result */}
              {result && q.explanation && (
                <div className="mt-3 p-3 bg-amber-50 rounded-xl border border-amber-200/60 text-xs text-amber-900">
                  <strong className="text-amber-800 block mb-0.5 font-bold">Faculty Explanation:</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!result && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-6 py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
          >
            {isSubmitting ? (
              <span>Grading DPP...</span>
            ) : (
              <>
                <span>Submit Practice Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
