import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { X, ShieldAlert, Smartphone, Mail, Lock, UserCheck, ArrowRight } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, phoneOtpLogin, login, register, switchDemoRole } = useAuth();
  const [tab, setTab] = useState<'otp' | 'password' | 'register'>('otp');
  const [phone, setPhone] = useState('9877654335');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('1234');
  const [email, setEmail] = useState('student@edulearn.com');
  const [password, setPassword] = useState('Student@123');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!otpSent) {
      setOtpSent(true);
      return;
    }

    // Verify OTP
    setLoading(true);
    try {
      await phoneOtpLogin(phone, 'student');
      setOtpSent(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password, phone, 'student');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors p-1 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* PW Gold Ribbon Badge Graphic (Replicating Screenshot) */}
        <div className="pt-8 pb-4 flex justify-center">
          <div className="relative flex items-center justify-center">
            {/* Scalloped Gold Badge */}
            <div className="w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-300 flex items-center justify-center shadow-inner">
              {/* Phone graphic with CW */}
              <div className="w-10 h-14 bg-white border-2 border-slate-800 rounded-lg flex flex-col items-center justify-between p-1 shadow-sm">
                <div className="w-3 h-0.5 bg-slate-400 rounded-full" />
                <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center">
                  <span className="text-[10px] font-black text-amber-400">CW</span>
                </div>
                <div className="w-4 h-1 bg-amber-400 rounded-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-100 px-6 text-sm font-semibold text-slate-500">
          <button
            onClick={() => { setTab('otp'); setError(''); }}
            className={`flex-1 pb-3 text-center transition-colors ${
              tab === 'otp' ? 'text-pw-primary border-b-2 border-pw-primary' : 'hover:text-slate-800'
            }`}
          >
            Mobile OTP
          </button>
          <button
            onClick={() => { setTab('password'); setError(''); }}
            className={`flex-1 pb-3 text-center transition-colors ${
              tab === 'password' ? 'text-pw-primary border-b-2 border-pw-primary' : 'hover:text-slate-800'
            }`}
          >
            Email Login
          </button>
          <button
            onClick={() => { setTab('register'); setError(''); }}
            className={`flex-1 pb-3 text-center transition-colors ${
              tab === 'register' ? 'text-pw-primary border-b-2 border-pw-primary' : 'hover:text-slate-800'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium rounded-lg">
              {error}
            </div>
          )}

          {tab === 'otp' && (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div>
                <label className="block text-base font-bold text-slate-800 mb-2">
                  Please enter your Mobile Number <span className="inline-block text-amber-500">···</span>
                </label>

                {!otpSent ? (
                  <div className="flex rounded-lg border-2 border-pw-primary/50 overflow-hidden focus-within:border-pw-primary focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                    <div className="bg-slate-50 px-3 py-3 border-r border-slate-200 text-sm font-bold text-slate-700 flex items-center space-x-1">
                      <span>IN +91</span>
                      <span className="text-xs text-slate-400">▼</span>
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="E.g 9877654335"
                      className="flex-1 px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none"
                      required
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500 font-medium">
                      6-digit OTP sent to <strong className="text-slate-800">+91 {phone}</strong> (Demo code: <strong>1234</strong>)
                    </p>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="Enter 4-digit OTP"
                      className="w-full px-4 py-3 text-center tracking-widest text-lg font-bold border-2 border-pw-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-slate-600 hover:bg-slate-700 active:bg-slate-800 text-white font-bold text-sm rounded-lg shadow transition-all flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <span>Verifying...</span>
                ) : otpSent ? (
                  <span>Verify OTP & Enter Classroom</span>
                ) : (
                  <span>Get OTP</span>
                )}
              </button>
            </form>
          )}

          {tab === 'password' && (
            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <div className="flex items-center border border-slate-300 rounded-lg px-3 py-2.5 focus-within:border-pw-primary">
                  <Mail className="w-4 h-4 text-slate-400 mr-2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@edulearn.com"
                    className="w-full text-sm focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="flex items-center border border-slate-300 rounded-lg px-3 py-2.5 focus-within:border-pw-primary">
                  <Lock className="w-4 h-4 text-slate-400 mr-2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-sm focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-sm rounded-lg shadow transition-all"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>
          )}

          {tab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rahul Sharma"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-pw-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@chitkarawallah.live"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-pw-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-pw-primary"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-sm rounded-lg shadow transition-all"
              >
                {loading ? 'Creating Account...' : 'Register as Student'}
              </button>
            </form>
          )}

          {/* Quick Demo Switcher Panel */}
          <div className="mt-5 p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider flex items-center">
                <UserCheck className="w-3.5 h-3.5 mr-1 text-pw-primary" />
                Quick 1-Click Evaluation Logins
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => switchDemoRole('student')}
                className="px-2 py-1.5 bg-white border border-purple-200 hover:border-pw-primary hover:bg-purple-50 rounded-lg text-xs font-bold text-slate-800 transition-colors shadow-sm"
              >
                👨‍🎓 Student
              </button>
              <button
                type="button"
                onClick={() => switchDemoRole('instructor')}
                className="px-2 py-1.5 bg-white border border-amber-200 hover:border-amber-500 hover:bg-amber-50 rounded-lg text-xs font-bold text-slate-800 transition-colors shadow-sm"
              >
                👨‍🏫 Faculty
              </button>
              <button
                type="button"
                onClick={() => switchDemoRole('admin')}
                className="px-2 py-1.5 bg-white border border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50 rounded-lg text-xs font-bold text-slate-800 transition-colors shadow-sm"
              >
                🛡️ Admin
              </button>
            </div>
          </div>

          {/* PW Trust & Security Notice (Matching Screenshot) */}
          <div className="mt-4 p-3 bg-blue-50/70 border border-blue-100 rounded-xl flex items-center space-x-2 text-xs text-slate-600">
            <ShieldAlert className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>
              Never share your <strong className="text-slate-800">login details</strong> on unauthorised apps or websites
            </span>
          </div>

          {/* Terms Footer */}
          <p className="mt-3 text-[11px] text-center text-slate-400">
            By continuing you agree to our{' '}
            <a href="#terms" className="text-slate-600 underline font-medium">Terms of use</a> &{' '}
            <a href="#privacy" className="text-slate-600 underline font-medium">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};
