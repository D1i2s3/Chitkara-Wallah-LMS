// Navigation Bar with PW-Style branding & quick access navigation
// Contributed by Niyati (Roll: 2410991298)
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.js';
import { ChevronDown, BookOpen, User as UserIcon, LogOut, LayoutDashboard, Shield, Award, PlayCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout, openAuthModal, switchDemoRole } = useAuth();
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: 'NEET UG', path: '/courses?category=NEET' },
    { name: 'IIT JEE', path: '/courses?category=IIT+JEE' },
    { name: 'B.Tech CSE & Placements', path: '/courses?category=B.Tech+CSE' },
    { name: 'School Boards (9th-12th)', path: '/courses?category=School+Boards' },
    { name: 'Govt Job Exams & GATE', path: '/courses?category=Govt+Job+Exams' },
    { name: 'Pre Foundation', path: '/courses?category=Pre+Foundation' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top PW Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-amber-500 via-pw-primary to-amber-500 w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Brand & Logo */}
          <div className="flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-amber-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <span className="text-white font-black text-lg tracking-tight">CW</span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight leading-tight">
                  CHITKARA<span className="text-pw-primary">WALLAH</span>
                </span>
                <span className="text-[10px] uppercase font-semibold text-amber-600 tracking-wider">
                  Padhai Ka Naya Adhyay
                </span>
              </div>
            </Link>

            {/* PW "All Courses" Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCoursesOpen(!isCoursesOpen)}
                onBlur={() => setTimeout(() => setIsCoursesOpen(false), 200)}
                className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg border border-pw-primary/30 text-pw-primary hover:bg-pw-primaryLight font-semibold text-sm transition-all"
              >
                <span>All Courses</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isCoursesOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCoursesOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Select Exam Category
                  </div>
                  {categories.map((cat) => (
                    <Link
                      key={cat.name}
                      to={cat.path}
                      onClick={() => setIsCoursesOpen(false)}
                      className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-purple-50 hover:text-pw-primary font-medium transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-2 pt-1">
                    <Link
                      to="/courses"
                      onClick={() => setIsCoursesOpen(false)}
                      className="block px-4 py-2 text-xs text-center font-bold text-pw-primary hover:underline"
                    >
                      View All 20+ Categories →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links (Matching PW Screenshot) */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-semibold text-slate-700">
            <Link to="/courses?category=Vidyapeeth" className="hover:text-pw-primary transition-colors">
              Vidyapeeth
            </Link>
            <Link to="/courses?category=B.Tech+CSE" className="hover:text-pw-primary transition-colors flex items-center space-x-1">
              <span>CW Skills</span>
              <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                HOT
              </span>
            </Link>
            <Link to="/courses" className="hover:text-pw-primary transition-colors">
              CW Store
            </Link>
            <Link to="/courses?category=Pre+Foundation" className="hover:text-pw-primary transition-colors">
              Class 1st - 8th
            </Link>
            <Link to="/courses?level=Dropper" className="hover:text-pw-primary transition-colors">
              Power Batch
            </Link>
            <Link to="/courses" className="hover:text-pw-primary transition-colors">
              Test Series
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-3">
            {user && (
              <Link
                to="/my-batches"
                className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-purple-50 hover:bg-purple-100 text-pw-primary font-extrabold text-xs rounded-xl border border-pw-primary/20 transition-all shadow-xs"
                title="View All Enrolled Batches"
              >
                <PlayCircle className="w-4 h-4 text-pw-primary" />
                <span>My Batches</span>
              </Link>
            )}

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  onBlur={() => setTimeout(() => setIsProfileOpen(false), 200)}
                  className="flex items-center space-x-2 p-1.5 rounded-full border border-slate-200 hover:border-pw-primary transition-colors"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="hidden sm:inline text-xs font-bold text-slate-800 pr-2">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-sm font-bold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-purple-100 text-pw-primary">
                        Role: {user.role}
                      </span>
                    </div>

                    <div className="py-1">
                      {user.role === 'student' && (
                        <Link
                          to="/my-learning"
                          className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                        >
                          <PlayCircle className="w-4 h-4 text-pw-primary" />
                          <span>My Enrolled Batches</span>
                        </Link>
                      )}

                      {(user.role === 'instructor' || user.role === 'admin') && (
                        <Link
                          to="/instructor/dashboard"
                          className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                        >
                          <LayoutDashboard className="w-4 h-4 text-amber-600" />
                          <span>Faculty Studio</span>
                        </Link>
                      )}

                      {user.role === 'admin' && (
                        <Link
                          to="/admin/dashboard"
                          className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                        >
                          <Shield className="w-4 h-4 text-emerald-600" />
                          <span>Admin Central</span>
                        </Link>
                      )}

                      <div className="border-t border-slate-100 my-1 pt-1 px-4">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Quick Demo Switch
                        </p>
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            onClick={() => switchDemoRole('student')}
                            className="px-2 py-1 bg-slate-100 hover:bg-purple-100 text-[11px] font-semibold rounded text-slate-700 hover:text-pw-primary"
                          >
                            Student
                          </button>
                          <button
                            onClick={() => switchDemoRole('instructor')}
                            className="px-2 py-1 bg-slate-100 hover:bg-amber-100 text-[11px] font-semibold rounded text-slate-700 hover:text-amber-800"
                          >
                            Faculty
                          </button>
                          <button
                            onClick={() => switchDemoRole('admin')}
                            className="px-2 py-1 bg-slate-100 hover:bg-emerald-100 text-[11px] font-semibold rounded text-slate-700 hover:text-emerald-800"
                          >
                            Admin
                          </button>
                        </div>
                      </div>

                      <div className="border-t border-slate-100 mt-2 pt-1">
                        <button
                          onClick={logout}
                          className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 font-medium"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={openAuthModal}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-5 py-2 rounded-lg shadow-sm hover:shadow transition-all"
              >
                Login/Register
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
