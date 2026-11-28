import React from 'react';
import { Radio, FileText, HelpCircle, Award } from 'lucide-react';

export const StatPillars: React.FC = () => {
  const stats = [
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center border border-rose-100 shadow-sm">
          <Radio className="w-6 h-6 animate-pulse" />
        </div>
      ),
      badge: 'LIVE',
      badgeColor: 'bg-rose-500 text-white',
      title: 'Daily Live',
      subtitle: 'Interactive classes'
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100 shadow-sm">
          <FileText className="w-6 h-6" />
        </div>
      ),
      badge: '10M+',
      badgeColor: 'bg-blue-600 text-white',
      title: '10 Million +',
      subtitle: 'Tests, sample papers & notes'
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-purple-50 text-pw-primary flex items-center justify-center border border-purple-100 shadow-sm">
          <HelpCircle className="w-6 h-6" />
        </div>
      ),
      badge: '24/7',
      badgeColor: 'bg-purple-600 text-white',
      title: '24 x 7',
      subtitle: 'Doubt solving sessions'
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-100 shadow-sm">
          <Award className="w-6 h-6" />
        </div>
      ),
      badge: 'CENTRES',
      badgeColor: 'bg-amber-600 text-white',
      title: '100 +',
      subtitle: 'Offline Vidyapeeth centres'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4"
          >
            {s.icon}
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {s.title}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {s.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
