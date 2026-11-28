// Course Catalog Page with batch exploration
// Authored by Nishi Dhiman (Roll: 2410991293)
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { PaymentGatewayModal, CoursePaymentData } from '../components/payment/PaymentGatewayModal.js';
import { Search, Filter, Star, Users, ArrowRight, BookOpen } from 'lucide-react';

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

export const CourseCatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  const levelParam = searchParams.get('level') || 'All';

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedLevel, setSelectedLevel] = useState(levelParam);
  const [priceFilter, setPriceFilter] = useState('all');
  const [selectedCourseForPayment, setSelectedCourseForPayment] = useState<CoursePaymentData | null>(null);

  const categories = [
    'All',
    'NEET',
    'IIT JEE',
    'B.Tech CSE',
    'School Boards',
    'Govt Job Exams',
    'Pre Foundation'
  ];

  const levels = ['All', 'Class 11', 'Class 12', 'Dropper', 'Beginner', 'Advanced'];

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const params: any = {};
        if (selectedCategory !== 'All') params.category = selectedCategory;
        if (selectedLevel !== 'All') params.level = selectedLevel;
        if (priceFilter !== 'all') params.price = priceFilter;
        if (search) params.search = search;

        const res = await api.get('/courses', { params });
        if (res.data.success) {
          setCourses(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching batches:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchCourses();
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [selectedCategory, selectedLevel, priceFilter, search]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              All Batches & Programs
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Explore India's most comprehensive batch curriculum designed for success
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search batches, teachers, exams..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-pw-primary"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="space-y-4">
          {/* Categories */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSearchParams(cat === 'All' ? {} : { category: cat });
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-pw-primary text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Secondary Level Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center mr-2">
              <Filter className="w-3.5 h-3.5 mr-1" /> Target Level:
            </span>
            {levels.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  selectedLevel === lvl
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-3xl h-96 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-extrabold text-lg text-slate-800">No Batches Found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your category or keyword filters to view available programs.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-pw-primary/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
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
      </div>

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        course={selectedCourseForPayment}
        isOpen={!!selectedCourseForPayment}
        onClose={() => setSelectedCourseForPayment(null)}
      />
    </div>
  );
};
