import React, { useState, useEffect } from 'react';
import { api } from '../../api/client.js';
import {
  ShieldCheck,
  TrendingUp,
  IndianRupee,
  Users,
  Award,
  CheckCircle,
  XCircle,
  Clock,
  Send,
  BarChart3
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const [revenueReport, setRevenueReport] = useState<any>(null);
  const [pendingCourses, setPendingCourses] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Payout Modal
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [payoutInstructorId, setPayoutInstructorId] = useState('');
  const [payoutAmount, setPayoutAmount] = useState('25000');
  const [payoutRef, setPayoutRef] = useState('CW-NEFT-889922');
  const [processingPayout, setProcessingPayout] = useState(false);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [revRes, coursesRes, usersRes] = await Promise.all([
        api.get('/admin/reports/revenue'),
        api.get('/admin/courses/pending'),
        api.get('/admin/users')
      ]);

      if (revRes.data.success) setRevenueReport(revRes.data.report);
      if (coursesRes.data.success) setPendingCourses(coursesRes.data.courses || []);
      if (usersRes.data.success) setUsersList(usersRes.data.users || []);
    } catch (err) {
      console.error('Failed to load admin telemetry', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUpdateStatus = async (courseId: string, status: 'published' | 'rejected') => {
    try {
      const res = await api.patch(`/admin/courses/${courseId}/status`, { status });
      if (res.data.success) {
        alert(`Course status updated to ${status}`);
        fetchAdminData();
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Status update failed');
    }
  };

  const handleDisbursePayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payoutInstructorId || !payoutAmount) return;

    setProcessingPayout(true);
    try {
      const res = await api.post('/admin/payouts', {
        instructorId: payoutInstructorId,
        amount: Number(payoutAmount),
        paymentReference: payoutRef
      });

      if (res.data.success) {
        alert('🎉 Instructor payout recorded and settled successfully!');
        setIsPayoutModalOpen(false);
        fetchAdminData();
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Payout failed');
    } finally {
      setProcessingPayout(false);
    }
  };

  // Prepare chart data from categories
  const categoryChartData = revenueReport?.categoryStats
    ? Object.entries(revenueReport.categoryStats).map(([key, val]: any) => ({
        name: key,
        revenue: val.revenue || 0,
        enrollments: val.enrollments || 0
      }))
    : [
        { name: 'NEET', revenue: 78000, enrollments: 39 },
        { name: 'IIT JEE', revenue: 99960, enrollments: 40 },
        { name: 'B.Tech CSE', revenue: 89970, enrollments: 30 },
        { name: 'Pre Foundation', revenue: 25980, enrollments: 20 }
      ];

  const COLORS = ['#5A4BDA', '#F59E0B', '#10B981', '#3B82F6', '#EC4899'];

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold uppercase tracking-wider flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                CW Central Operations & Finance
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Admin Governance Console
            </h1>
            <p className="text-sm text-slate-500">
              Audit platform transactions, approve new batch curricula, and disburse faculty payouts.
            </p>
          </div>

          <button
            onClick={() => setIsPayoutModalOpen(true)}
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Disburse Faculty Payout</span>
          </button>
        </div>

        {/* Financial KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Sales (GMV)</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">
              ₹{(revenueReport?.totalGmv || 294000).toLocaleString('en-IN')}
            </h3>
            <span className="text-[10px] text-slate-400">Total batch enrolments</span>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">CW Platform Fee (20%)</p>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">
              ₹{(revenueReport?.platformNetRevenue || 58800).toLocaleString('en-IN')}
            </h3>
            <span className="text-[10px] text-slate-400">Chitkara Wallah Net Revenue</span>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Instructor Pool (80%)</p>
            <h3 className="text-2xl font-black text-pw-primary mt-1">
              ₹{(revenueReport?.instructorTotalShare || 235200).toLocaleString('en-IN')}
            </h3>
            <span className="text-[10px] text-slate-400">Total faculty entitlement</span>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Disbursed Payouts</p>
            <h3 className="text-2xl font-black text-amber-600 mt-1">
              ₹{(revenueReport?.totalDisbursed || 110000).toLocaleString('en-IN')}
            </h3>
            <span className="text-[10px] text-slate-400">Settled via NEFT / UPI</span>
          </div>
        </div>

        {/* Financial Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-pw-primary" />
              <span>Revenue by Exam Category</span>
            </h3>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryChartData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#5A4BDA" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <h3 className="font-extrabold text-base text-slate-900">
              Platform Sales Split
            </h3>

            <div className="h-52 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Instructor Share', value: 80 },
                      { name: 'CW Platform Cut', value: 20 }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    <Cell fill="#5A4BDA" />
                    <Cell fill="#F59E0B" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-pw-primary mr-1.5" />
                  Faculty Share (80%)
                </span>
                <strong className="text-slate-800">80%</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-1.5" />
                  Platform Operation Fee (20%)
                </span>
                <strong className="text-slate-800">20%</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Batch Moderation & Approvals */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Batch Approval & Moderation Queue</h3>
              <p className="text-xs text-slate-500">Review drafted batches and publish them to students</p>
            </div>
            <span className="px-3 py-1 bg-amber-100 text-amber-800 font-bold text-xs rounded-full">
              {pendingCourses.length} Batches Pending
            </span>
          </div>

          {pendingCourses.length === 0 ? (
            <p className="text-slate-400 text-xs italic text-center py-6">
              All courses have been reviewed and published!
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {pendingCourses.map((c) => (
                <div key={c._id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800">{c.title}</h4>
                    <div className="flex items-center space-x-2 text-xs text-slate-500 mt-0.5">
                      <span>Faculty: {c.instructorId?.name || 'Alakh Sir'}</span>
                      <span>•</span>
                      <span>Category: {c.category}</span>
                      <span>•</span>
                      <span>₹{c.price}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleUpdateStatus(c._id, 'published')}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center space-x-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Approve & Publish</span>
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(c._id, 'rejected')}
                      className="px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs rounded-xl transition-colors flex items-center space-x-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal: Disburse Payout */}
        {isPayoutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 space-y-4">
              <h3 className="text-lg font-black text-slate-900">Disburse Faculty Settlement</h3>

              <form onSubmit={handleDisbursePayout} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Faculty</label>
                  <select
                    value={payoutInstructorId}
                    onChange={(e) => setPayoutInstructorId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                    required
                  >
                    <option value="">-- Choose Instructor --</option>
                    {usersList
                      .filter((u) => u.role === 'instructor')
                      .map((u) => (
                        <option key={u._id} value={u._id}>
                          {u.name} ({u.email})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Disbursement Amount (₹)</label>
                  <input
                    type="number"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Payment Reference / UTR</label>
                  <input
                    type="text"
                    value={payoutRef}
                    onChange={(e) => setPayoutRef(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsPayoutModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-600 font-bold rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={processingPayout}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow"
                  >
                    {processingPayout ? 'Processing...' : 'Confirm Settlement'}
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
