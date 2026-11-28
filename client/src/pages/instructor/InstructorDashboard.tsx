import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.js';
import {
  Users,
  IndianRupee,
  BookOpen,
  Plus,
  ArrowRight,
  TrendingUp,
  Video,
  Layers,
  Award
} from 'lucide-react';

export const InstructorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // New Course modal state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('IIT JEE');
  const [newPrice, setNewPrice] = useState('2499');
  const [creating, setCreating] = useState(false);

  const fetchInstructorData = async () => {
    try {
      setLoading(true);
      const [coursesRes, analyticsRes] = await Promise.all([
        api.get('/instructor/courses'),
        api.get('/instructor/analytics')
      ]);

      if (coursesRes.data.success) {
        setCourses(coursesRes.data.courses || []);
      }
      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.analytics || null);
      }
    } catch (err) {
      console.error('Failed to load instructor data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructorData();
  }, []);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setCreating(true);
    try {
      const res = await api.post('/instructor/courses', {
        title: newTitle,
        category: newCategory,
        price: Number(newPrice) || 0,
        discountPrice: Math.round((Number(newPrice) || 0) * 0.8)
      });

      if (res.data.success) {
        setIsCreateOpen(false);
        setNewTitle('');
        fetchInstructorData();
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create course');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
                CW Faculty Studio
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Welcome, {user?.name}!
            </h1>
            <p className="text-sm text-slate-500">
              Manage your batch curricula, upload high-yield lectures, and monitor student enrollments.
            </p>
          </div>

          <button
            onClick={() => setIsCreateOpen(true)}
            className="px-5 py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Launch New Batch</span>
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Learners</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                {analytics?.totalEnrollments?.toLocaleString() || '28,450'}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Sales</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                ₹{(analytics?.grossSales || 145000).toLocaleString('en-IN')}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <IndianRupee className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Net Faculty Share (80%)</p>
              <h3 className="text-2xl font-black text-pw-primary mt-1">
                ₹{(analytics?.totalEarned || 116000).toLocaleString('en-IN')}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-pw-primary flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Payout</p>
              <h3 className="text-2xl font-black text-amber-600 mt-1">
                ₹{(analytics?.pendingBalance || 48000).toLocaleString('en-IN')}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Courses Table / List */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Your Authored Batches</h2>
              <p className="text-xs text-slate-500">Configure syllabus, video transcode queues, and DPPs</p>
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-slate-400 text-sm">Loading studio batches...</div>
          ) : courses.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">No batches created yet.</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {courses.map((c) => (
                <div key={c._id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={c.thumbnail}
                      alt={c.title}
                      className="w-16 h-12 rounded-xl object-cover bg-slate-900 flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">{c.title}</h4>
                      <div className="flex items-center space-x-3 text-xs text-slate-500 mt-0.5">
                        <span className="font-semibold text-pw-primary">{c.category}</span>
                        <span>•</span>
                        <span>₹{c.discountPrice || c.price}</span>
                        <span>•</span>
                        <span className="capitalize px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {c.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 w-full sm:w-auto">
                    <Link
                      to={`/instructor/builder/${c._id}`}
                      className="px-4 py-2 bg-slate-100 hover:bg-purple-50 text-slate-800 hover:text-pw-primary font-bold text-xs rounded-xl transition-colors flex items-center space-x-1.5"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Curriculum & Transcode Queue</span>
                    </Link>
                    <Link
                      to={`/learn/${c._id}`}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors flex items-center space-x-1.5"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Preview Player</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal: Create Batch */}
        {isCreateOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 space-y-4">
              <h3 className="text-lg font-black text-slate-900">Launch New Chitkara Wallah Batch</h3>

              <form onSubmit={handleCreateCourse} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Batch Title</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Lakshya NEET 2027 Rapid Revision"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-pw-primary text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-pw-primary text-xs font-semibold"
                  >
                    <option value="NEET">NEET</option>
                    <option value="IIT JEE">IIT JEE</option>
                    <option value="B.Tech CSE">B.Tech CSE</option>
                    <option value="School Boards">School Boards</option>
                    <option value="Govt Job Exams">Govt Job Exams</option>
                    <option value="Pre Foundation">Pre Foundation</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-pw-primary text-xs"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-600 font-bold rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="px-5 py-2 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold rounded-lg text-xs shadow"
                  >
                    {creating ? 'Creating...' : 'Create Batch'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
