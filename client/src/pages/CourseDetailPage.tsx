// Course detail view and checkout trigger
// Authored by Nishi Dhiman (Roll: 2410991293) & Niyati (Roll: 2410991298)
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.js';
import { PaymentGatewayModal } from '../components/payment/PaymentGatewayModal.js';
import {
  Star,
  Users,
  ShieldCheck,
  CheckCircle,
  PlayCircle,
  Lock,
  ChevronDown,
  Award,
  Clock,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface SyllabusLesson {
  _id: string;
  title: string;
  type: string;
  durationSec: number;
  order: number;
  isPreview: boolean;
  streamUrl?: string;
}

interface SyllabusSection {
  _id: string;
  title: string;
  order: number;
  lessons: SyllabusLesson[];
}

export const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();

  const [course, setCourse] = useState<any | null>(null);
  const [syllabus, setSyllabus] = useState<SyllabusSection[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const fetchCourseData = async () => {
    try {
      const res = await api.get(`/courses/${slug}`);
      if (res.data.success) {
        setCourse(res.data.course);
        setSyllabus(res.data.syllabus || []);
        setIsEnrolled(res.data.isEnrolled || false);
      }
    } catch (err) {
      console.error('Failed to load course details', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [slug, user]);

  const handleEnrollNow = async () => {
    if (!user) {
      openAuthModal();
      return;
    }

    setEnrolling(true);
    try {
      const res = await api.post('/enrollments', {
        courseId: course._id,
        paymentId: `CW-RAZORPAY-TXN-${Date.now()}`
      });

      if (res.data.success) {
        setIsEnrolled(true);
        navigate(`/learn/${course._id}`);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-pw-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Batch Not Found</h2>
        <Link to="/courses" className="mt-4 px-4 py-2 bg-pw-primary text-white rounded-xl text-sm font-bold">
          Back to Batches
        </Link>
      </div>
    );
  }

  const effectivePrice = course.discountPrice || course.price;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      
      {/* Top Hero Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-white/10 text-slate-300 rounded-full text-xs font-bold">
                  {course.level}
                </span>
                {course.targetExam && (
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-bold">
                    Target: {course.targetExam}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                {course.title}
              </h1>

              <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
                {course.subtitle || course.description}
              </p>

              <div className="flex items-center space-x-4 text-xs font-bold text-slate-300 pt-2">
                <span className="flex items-center text-amber-400">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {course.avgRating} ({course.reviewCount.toLocaleString()} reviews)
                </span>
                <span>•</span>
                <span className="flex items-center text-slate-300">
                  <Users className="w-4 h-4 mr-1 text-cyan-400" />
                  {course.enrollCount.toLocaleString()} Students Enrolled
                </span>
                <span>•</span>
                <span className="text-emerald-400">Hinglish / English Lectures</span>
              </div>
            </div>

            {/* Sticky Pricing Box on Right */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl p-6 text-slate-900 shadow-2xl border border-slate-200">
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-900">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="px-3 py-1 bg-amber-500 text-slate-950 font-black text-xs rounded-full shadow">
                      CHITKARA WALLAH BATCH
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-slate-900">
                      ₹{effectivePrice.toLocaleString('en-IN')}/-
                    </span>
                    {course.discountPrice > 0 && (
                      <span className="text-sm font-bold text-slate-400 line-through">
                        ₹{course.price.toLocaleString('en-IN')}/-
                      </span>
                    )}
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                      Special Offer
                    </span>
                  </div>

                  {isEnrolled ? (
                    <Link
                      to={`/learn/${course._id}`}
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all text-center flex items-center justify-center space-x-2"
                    >
                      <PlayCircle className="w-5 h-5" />
                      <span>Resume Learning in Classroom</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (!user) {
                          openAuthModal();
                          return;
                        }
                        setIsPaymentModalOpen(true);
                      }}
                      className="w-full py-4 bg-pw-primary hover:bg-pw-primaryDark text-white font-black text-sm rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Enroll Now for ₹{effectivePrice}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )}

                  <div className="space-y-2 pt-2 text-xs font-medium text-slate-600">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Full syllabus live & recorded access until exam</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Daily Practice Problems (DPP) with video solutions</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Cryptographic signed streaming with student watermarking</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Auto-issued PDF Certificate upon completion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-10">
            
            {/* Features Banner */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Batch Offerings & Highlights</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {course.features && course.features.map((feat: string, i: number) => (
                  <div key={i} className="flex items-center space-x-2.5 p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-800">
                    <CheckCircle className="w-4 h-4 text-pw-primary flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Preview Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Course Curriculum & Syllabus
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {syllabus.length} Modules • Preview available for sample lectures
                  </p>
                </div>
              </div>

              {/* Free Preview Video Player Modal if Opened */}
              {previewVideoUrl && (
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-white text-xs">
                    <span className="font-bold flex items-center space-x-1.5 text-amber-400">
                      <PlayCircle className="w-4 h-4" />
                      <span>Free Lecture Preview</span>
                    </span>
                    <button
                      onClick={() => setPreviewVideoUrl(null)}
                      className="text-slate-400 hover:text-white"
                    >
                      Close Preview ✕
                    </button>
                  </div>
                  <video
                    src={previewVideoUrl}
                    controls
                    autoPlay
                    className="w-full rounded-xl aspect-video bg-black"
                  />
                </div>
              )}

              {/* Modules List */}
              <div className="space-y-3">
                {syllabus.map((section, sIdx) => (
                  <div key={section._id} className="border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="bg-slate-50 px-5 py-3.5 flex items-center justify-between font-bold text-sm text-slate-800">
                      <span>{section.title}</span>
                      <span className="text-xs font-semibold text-slate-400">
                        {section.lessons.length} Lessons
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {section.lessons.map((lesson) => (
                        <div
                          key={lesson._id}
                          className="px-5 py-3 flex items-center justify-between text-xs hover:bg-purple-50/30 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            {lesson.isPreview || isEnrolled ? (
                              <PlayCircle className="w-4 h-4 text-pw-primary flex-shrink-0" />
                            ) : (
                              <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                            )}
                            <span className="font-semibold text-slate-800">{lesson.title}</span>
                          </div>

                          <div className="flex items-center space-x-3">
                            <span className="text-slate-400 font-mono text-[11px]">
                              {Math.round(lesson.durationSec / 60)} min
                            </span>

                            {lesson.isPreview ? (
                              <button
                                onClick={() =>
                                  setPreviewVideoUrl(
                                    lesson.streamUrl ||
                                      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
                                  )
                                }
                                className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold rounded-lg text-[10px] transition-colors"
                              >
                                Free Preview
                              </button>
                            ) : (
                              !isEnrolled && (
                                <span className="text-[10px] font-bold text-slate-400 uppercase">
                                  Enrolment Locked
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Outcomes */}
            {course.learningOutcomes && course.learningOutcomes.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-extrabold text-slate-900">What You Will Learn</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.learningOutcomes.map((out: string, idx: number) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        course={course}
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSuccess={() => setIsEnrolled(true)}
      />
    </div>
  );
};
