import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { HeroCarousel } from '../components/home/HeroCarousel.js';
import { StatPillars } from '../components/home/StatPillars.js';
import { ExamCategories } from '../components/home/ExamCategories.js';
import { FloatingDoubtButton } from '../components/home/FloatingDoubtButton.js';
import { PaymentGatewayModal, CoursePaymentData } from '../components/payment/PaymentGatewayModal.js';
import { Star, Users, CheckCircle, ArrowRight, Sparkles, BookOpen } from 'lucide-react';

interface Course {
  _id: string;
  title: string;
  slug: string;
  subtitle: string;
  description?: string;
  thumbnail: string;
  price: number;
  discountPrice: number;
  category: string;
  level: string;
  avgRating: number;
  reviewCount: number;
  enrollCount: number;
  features: string[];
}

export const HomePage: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourseForPayment, setSelectedCourseForPayment] = useState<CoursePaymentData | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses?limit=6');
        if (res.data.success) {
          setCourses(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load courses', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Hero Promo Carousel */}
      <HeroCarousel />

      {/* 2. Four Stat Pillars (Live, 10M+ DPPs, 24x7 Doubts, Centres) */}
      <StatPillars />

      {/* 3. Exam Categories Grid */}
      <ExamCategories />

      {/* 4. Trending Batches Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-100 text-pw-primary rounded-full text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>POPULAR BATCHES</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Bharat's Most Enrolled Batches
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top curated learning programs with daily live classes, DPPs, and comprehensive test series
            </p>
          </div>

          <Link
            to="/courses"
            className="px-5 py-2.5 rounded-xl border border-pw-primary text-pw-primary font-bold text-sm hover:bg-pw-primary hover:text-white transition-all flex items-center space-x-2"
          >
            <span>Explore All Batches</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-3xl h-96 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-pw-primary/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-amber-400 border border-white/10 uppercase tracking-wider">
                    {course.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-pw-primary text-white text-[11px] font-black px-2.5 py-0.5 rounded-md shadow">
                    ₹{course.discountPrice || course.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 mb-1">
                      <span className="flex items-center text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current mr-0.5" />
                        {course.avgRating} ({course.reviewCount.toLocaleString()})
                      </span>
                      <span>•</span>
                      <span className="flex items-center text-slate-500">
                        <Users className="w-3.5 h-3.5 mr-1" />
                        {course.enrollCount.toLocaleString()} Students
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-pw-primary transition-colors line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {course.subtitle || course.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  {course.features && course.features.length > 0 && (
                    <div className="border-t border-slate-100 pt-3 space-y-1.5">
                      {course.features.slice(0, 2).map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-600">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span className="truncate font-medium">{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Bottom Action */}
                  <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 line-through block">₹{course.price}</span>
                      <span className="text-lg font-black text-slate-900">
                        ₹{course.discountPrice || course.price}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/course/${course.slug}`}
                        className="px-2.5 py-2 text-slate-500 hover:text-pw-primary text-[11px] font-bold transition-colors hidden sm:inline-block"
                        title="View Detailed Syllabus"
                      >
                        Syllabus
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelectedCourseForPayment(course)}
                        className="px-4 py-2 bg-slate-900 hover:bg-pw-primary text-white text-xs font-bold rounded-xl shadow transition-colors flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Explore Batch</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        course={selectedCourseForPayment}
        isOpen={!!selectedCourseForPayment}
        onClose={() => setSelectedCourseForPayment(null)}
      />

      {/* Floating 24x7 PW Doubt Engine */}
      <FloatingDoubtButton />
    </div>
  );
};
