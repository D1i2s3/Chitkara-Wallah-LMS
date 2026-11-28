import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.js';
import { SecureVideoPlayer } from '../components/player/SecureVideoPlayer.js';
import { QuizModal } from '../components/classroom/QuizModal.js';
import { AssignmentModal } from '../components/classroom/AssignmentModal.js';
import { LiveClassModal } from '../components/classroom/LiveClassModal.js';
import { CertificateModal } from '../components/classroom/CertificateModal.js';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Circle,
  PlayCircle,
  HelpCircle,
  FileText,
  Lock,
  MessageSquare,
  Sparkles,
  Send,
  Radio
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LessonItem {
  _id: string;
  title: string;
  type: 'video' | 'quiz' | 'assignment' | 'notes';
  durationSec: number;
  order: number;
  isPreview: boolean;
  content?: string;
  quizQuestions?: any[];
  progress: {
    isCompleted: boolean;
    lastPositionSec: number;
    watchedSeconds: number;
  };
  quizAttempt?: any;
}

interface SectionItem {
  _id: string;
  title: string;
  order: number;
  lessons: LessonItem[];
}

export const LearnCoursePage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { user } = useAuth();

  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [curriculum, setCurriculum] = useState<SectionItem[]>([]);
  const [activeLesson, setActiveLesson] = useState<LessonItem | null>(null);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Certificate & Live Class Modal states
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isLiveClassOpen, setIsLiveClassOpen] = useState(false);

  // Classroom Discussion tab state
  const [activeTab, setActiveTab] = useState<'overview' | 'dpp' | 'doubts'>('overview');
  const [doubts, setDoubts] = useState<Array<{ id: string; author: string; text: string; time: string; answer?: string }>>([
    {
      id: '1',
      author: 'Rohit Verma',
      text: 'Sir, in Kinematics lecture 1, does relative velocity formula apply in 3D frame?',
      time: '2 hours ago',
      answer: 'Yes Rohit! Break the relative vector into Cartesian components: v_rel = v_x i + v_y j + v_z k.'
    }
  ]);
  const [newDoubtText, setNewDoubtText] = useState('');

  const fetchClassroomData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(`/learn/${courseId}`);
      if (res.data.success) {
        setCourse(res.data.course);
        setEnrollment(res.data.enrollment);
        setCurriculum(res.data.curriculum || []);
        setProgressPercent(res.data.enrollment?.progressPercent || 0);

        // Select first lesson by default if none active
        if (!activeLesson && res.data.curriculum.length > 0) {
          const firstLesson = res.data.curriculum[0].lessons[0];
          if (firstLesson) setActiveLesson(firstLesson);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Access Denied: You must be enrolled in this batch.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClassroomData();
  }, [courseId]);

  // Callback when video or quiz updates progress
  const handleProgressUpdated = (newPercent: number, isLessonCompleted: boolean) => {
    setProgressPercent(newPercent);

    if (activeLesson && isLessonCompleted) {
      // Update local completed state
      setCurriculum((prev) =>
        prev.map((sec) => ({
          ...sec,
          lessons: sec.lessons.map((l) =>
            l._id === activeLesson._id
              ? { ...l, progress: { ...l.progress, isCompleted: true } }
              : l
          )
        }))
      );
    }

    if (newPercent === 100) {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    }
  };

  const handlePostDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoubtText.trim()) return;

    const newEntry = {
      id: Date.now().toString(),
      author: user?.name || 'Student',
      text: newDoubtText.trim(),
      time: 'Just now',
      answer: 'CW Guru is reviewing your doubt. You will receive an instant answer shortly!'
    };

    setDoubts([newEntry, ...doubts]);
    setNewDoubtText('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-pw-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800">Classroom Guard</h2>
        <p className="text-sm text-slate-500 max-w-md mt-2">{error}</p>
        <Link
          to={`/courses`}
          className="mt-6 px-6 py-2.5 bg-pw-primary text-white font-bold text-sm rounded-xl shadow"
        >
          View Batches & Enroll
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col">
      
      {/* Top Classroom Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-3 flex items-center justify-between z-30">
        <div className="flex items-center space-x-4">
          <Link
            to="/courses"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-sm sm:text-base font-extrabold text-white truncate max-w-xs sm:max-w-md">
              {course.title}
            </h1>
            <p className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">
              Chitkara Wallah LMS Classroom
            </p>
          </div>
        </div>

        {/* Progress & Certificate Button */}
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex flex-col items-end">
            <div className="flex items-center space-x-2 text-xs font-bold">
              <span className="text-slate-400">Batch Progress:</span>
              <span className="text-emerald-400">{progressPercent}% Completed</span>
            </div>
            <div className="w-36 h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500"
              />
            </div>
          </div>

          {/* Live Class WebRTC Button */}
          <button
            onClick={() => setIsLiveClassOpen(true)}
            className="px-3.5 py-1.5 rounded-xl font-black text-xs bg-rose-600 hover:bg-rose-700 text-white flex items-center space-x-1.5 shadow transition-all animate-pulse"
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Live Class 🔴</span>
          </button>

          {/* Certificate Trigger Button */}
          <button
            onClick={() => setIsCertificateOpen(true)}
            className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow transition-all ${
              progressPercent === 100 || enrollment?.certificateIssued
                ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 font-black animate-pulse'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>
              {progressPercent === 100 || enrollment?.certificateIssued
                ? 'Claim Certificate 🎓'
                : 'Certificate Locked'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Classroom Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Left/Main Column: Player & Interactive Content */}
        <div className="lg:col-span-8 p-4 sm:p-6 space-y-6 overflow-y-auto">
          
          {/* Active Player, DPP Quiz or Assignment Container */}
          {activeLesson ? (
            activeLesson.type === 'quiz' ? (
              <QuizModal
                lessonId={activeLesson._id}
                courseId={course._id}
                title={activeLesson.title}
                questions={activeLesson.quizQuestions || []}
                onQuizCompleted={() => handleProgressUpdated(100, true)}
              />
            ) : activeLesson.type === 'assignment' ? (
              <AssignmentModal
                lessonId={activeLesson._id}
                courseId={course._id}
                title={activeLesson.title}
                instructions={activeLesson.content}
                onAssignmentSubmitted={() => handleProgressUpdated(100, true)}
              />
            ) : (
              <SecureVideoPlayer
                lessonId={activeLesson._id}
                courseId={course._id}
                title={activeLesson.title}
                initialPositionSec={activeLesson.progress?.lastPositionSec || 0}
                onProgressUpdated={handleProgressUpdated}
              />
            )
          ) : (
            <div className="bg-slate-900 rounded-2xl aspect-video flex items-center justify-center">
              <p className="text-slate-400 text-sm">Select a lecture from the curriculum to begin.</p>
            </div>
          )}

          {/* Classroom Tabs (Overview, DPP, Discussion Forum) */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="flex border-b border-slate-800 text-xs font-bold text-slate-400 px-4">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-3 px-4 border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-pw-primary text-white'
                    : 'border-transparent hover:text-slate-200'
                }`}
              >
                Lecture Notes & Blueprint
              </button>
              <button
                onClick={() => setActiveTab('doubts')}
                className={`py-3 px-4 border-b-2 transition-colors flex items-center space-x-1.5 ${
                  activeTab === 'doubts'
                    ? 'border-pw-primary text-white'
                    : 'border-transparent hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                <span>Q&A Doubt Forum ({doubts.length})</span>
              </button>
            </div>

            <div className="p-5 text-xs text-slate-300">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-white">
                    {activeLesson?.title || 'Lesson Details'}
                  </h4>
                  <p className="leading-relaxed text-slate-300">
                    {activeLesson?.content ||
                      'Comprehensive lecture notes, handwritten formulas, and DPP questions prepared by Chitkara Wallah star faculties.'}
                  </p>
                  <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-amber-400" />
                      <div>
                        <p className="font-bold text-white">Download Lecture DPP & Notes (PDF)</p>
                        <p className="text-[10px] text-slate-400">Classroom Formula Sheet • 2.4 MB</p>
                      </div>
                    </div>
                    <button
                      onClick={() => alert('Downloading official CW Lecture Notes PDF...')}
                      className="px-3 py-1.5 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold rounded-lg text-xs transition-colors"
                    >
                      Download PDF
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'doubts' && (
                <div className="space-y-5">
                  {/* Post Doubt Form */}
                  <form onSubmit={handlePostDoubt} className="flex gap-2">
                    <input
                      type="text"
                      value={newDoubtText}
                      onChange={(e) => setNewDoubtText(e.target.value)}
                      placeholder="Ask Alakh Sir or peers a question about this topic..."
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-pw-primary"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold rounded-xl shadow transition-colors flex items-center space-x-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Post</span>
                    </button>
                  </form>

                  {/* Doubts Thread */}
                  <div className="space-y-3">
                    {doubts.map((d) => (
                      <div key={d.id} className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-bold text-slate-200">{d.author}</span>
                          <span>{d.time}</span>
                        </div>
                        <p className="text-slate-100 font-medium">{d.text}</p>
                        {d.answer && (
                          <div className="mt-2 p-2.5 bg-purple-950/40 border border-purple-800/40 rounded-lg text-purple-200 space-y-1">
                            <span className="text-[10px] font-black text-amber-400 uppercase tracking-wider block">
                              Faculty Solution:
                            </span>
                            <p>{d.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Curriculum Accordion Drawer */}
        <div className="lg:col-span-4 bg-slate-900 border-l border-slate-800 p-4 sm:p-5 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-extrabold text-sm text-white">Batch Curriculum</h3>
            <span className="text-xs text-slate-400 font-mono">
              {curriculum.reduce((acc, curr) => acc + curr.lessons.length, 0)} Items
            </span>
          </div>

          <div className="space-y-3">
            {curriculum.map((section, sIdx) => (
              <div key={section._id} className="bg-slate-800/60 rounded-xl border border-slate-700/60 overflow-hidden">
                <div className="px-4 py-3 bg-slate-800 text-xs font-bold text-slate-200 flex items-center justify-between">
                  <span>{section.title}</span>
                  <span className="text-[10px] text-slate-400">{section.lessons.length} lessons</span>
                </div>

                <div className="divide-y divide-slate-800/60">
                  {section.lessons.map((lesson) => {
                    const isActive = activeLesson?._id === lesson._id;
                    const isCompleted = lesson.progress?.isCompleted;

                    return (
                      <button
                        key={lesson._id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`w-full text-left p-3 flex items-start justify-between text-xs transition-colors ${
                          isActive
                            ? 'bg-pw-primary/20 text-white font-bold border-l-4 border-pw-primary'
                            : 'hover:bg-slate-700/40 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start space-x-2.5">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                          )}

                          <div>
                            <p className="line-clamp-2 leading-tight">{lesson.title}</p>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {lesson.type === 'quiz' ? 'DPP Quiz' : `${Math.round(lesson.durationSec / 60)} min`}
                            </span>
                          </div>
                        </div>

                        {lesson.type === 'quiz' && (
                          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded text-[9px] font-bold">
                            DPP
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Modal */}
      {isCertificateOpen && (
        <CertificateModal
          enrollmentId={enrollment?._id}
          courseTitle={course?.title || 'Chitkara Wallah Batch'}
          studentName={user?.name || 'Dishant Soni'}
          certificateId={enrollment?.certificateId}
          onClose={() => setIsCertificateOpen(false)}
        />
      )}

      {/* Live Class WebRTC Modal */}
      {isLiveClassOpen && (
        <LiveClassModal
          courseId={course?._id}
          courseTitle={course?.title || 'Live Batch Class'}
          userName={user?.name || 'Student'}
          onClose={() => setIsLiveClassOpen(false)}
        />
      )}

    </div>
  );
};
