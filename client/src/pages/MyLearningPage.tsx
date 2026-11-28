// MyLearningPage: Student dashboard displaying purchased & enrolled batches
// Authored by Nishi Dhiman (Roll: 2410991293)
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.js';
import { PlayCircle, Award, BookOpen, Clock } from 'lucide-react';

export const MyLearningPage: React.FC = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyBatches = async () => {
      try {
        const res = await api.get('/enrollments/my');
        if (res.data.success) {
          setEnrollments(res.data.enrollments || []);
        }
      } catch (err) {
        console.error('Failed to fetch enrollments', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBatches();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              My Enrolled Batches
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Welcome back, {user?.name}! Continue your preparation and solve today's DPPs.
            </p>
          </div>
          <div className="hidden sm:block">
            <span className="px-4 py-2 bg-purple-100 text-pw-primary font-bold text-xs rounded-xl">
              {enrollments.length} Active Batches
            </span>
          </div>
        </div>

        {/* Batches Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white rounded-3xl h-80 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : enrollments.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-4">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">You haven't enrolled in any batch yet</h3>
            <p className="text-xs text-slate-500">
              Browse our high-yield NEET, JEE, and CSE programs to start learning.
            </p>
            <Link
              to="/courses"
              className="inline-block px-5 py-2.5 bg-pw-primary text-white font-bold text-xs rounded-xl shadow"
            >
              Explore Batches
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((en) => {
              const course = en.courseId;
              if (!course) return null;

              return (
                <div
                  key={en._id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video bg-slate-900">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-amber-400">
                          {course.category}
                        </span>
                        <span className="bg-emerald-600/90 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold text-white flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Active
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="font-extrabold text-base text-slate-900 line-clamp-2">
                        {course.title}
                      </h3>

                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-slate-500">Completed:</span>
                          <span className="text-pw-primary">{en.progressPercent}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${en.progressPercent}%` }}
                            className="h-full bg-gradient-to-r from-pw-primary to-amber-500 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      to={`/learn/${course._id}`}
                      className="w-full py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center space-x-2"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>{en.progressPercent > 0 ? 'Resume Learning' : 'Start Learning'}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
