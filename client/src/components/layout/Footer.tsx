// Modern EdTech Footer with Chitkara University branding
// Authored by Niyati (Roll: 2410991298)
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Smartphone, ShieldCheck, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-12 pb-8 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-amber-400 flex items-center justify-center shadow">
                <span className="text-white font-black text-lg">CW</span>
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                CHITKARA<span className="text-pw-primary">WALLAH</span>
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              We provide high quality, affordable educational batches across Bharat. Transforming students from dreamers into high rankers.
            </p>

            <div className="flex items-center space-x-2 text-slate-300">
              <span className="flex items-center text-amber-400 font-bold">
                Made with <Heart className="w-3.5 h-3.5 fill-current text-rose-500 mx-1" /> for Indian Students
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">Exam Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/courses?category=NEET" className="hover:text-amber-400 transition-colors">NEET Medical</Link></li>
              <li><Link to="/courses?category=IIT+JEE" className="hover:text-amber-400 transition-colors">IIT JEE Main & Adv</Link></li>
              <li><Link to="/courses?category=B.Tech+CSE" className="hover:text-amber-400 transition-colors">B.Tech CSE & SDE</Link></li>
              <li><Link to="/courses?category=School+Boards" className="hover:text-amber-400 transition-colors">School Boards (9th-12th)</Link></li>
              <li><Link to="/courses?category=Pre+Foundation" className="hover:text-amber-400 transition-colors">Pre Foundation & NTSE</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">Chitkara Wallah</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Alakh Sir</a></li>
              <li><a href="#centres" className="hover:text-amber-400 transition-colors">Vidyapeeth Offline Centres</a></li>
              <li><a href="#dpp" className="hover:text-amber-400 transition-colors">Daily Practice Problems (DPP)</a></li>
              <li><a href="#careers" className="hover:text-amber-400 transition-colors">Faculty Hiring</a></li>
              <li><a href="#terms" className="hover:text-amber-400 transition-colors">Privacy & Terms</a></li>
            </ul>
          </div>

          {/* App download & Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">Mobile App & Support</h4>
            <p className="text-[11px] text-slate-400">
              Experience adaptive video playback and offline notes on CW Android & iOS app.
            </p>
            <div className="space-y-2">
              <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex items-center space-x-2 text-white">
                <Smartphone className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-[11px]">Download CW App</span>
              </div>
              <div className="text-[11px] text-slate-400">
                <p>📞 Toll Free: 1800-CHITKARA-CW</p>
                <p>✉️ support@chitkarawallah.live</p>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© 2026 Chitkara Wallah Private Limited. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <a href="#security" className="hover:text-slate-300">Security Guard</a>
            <a href="#privacy" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
