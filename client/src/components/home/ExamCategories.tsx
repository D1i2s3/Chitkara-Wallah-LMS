// Exam Categories Component: JEE, NEET, GATE and Foundation filters
// Authored by Niyati (Roll: 2410991298)
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Stethoscope, Atom, Backpack, BookOpen, Landmark, Laptop } from 'lucide-react';

export const ExamCategories: React.FC = () => {
  const categories = [
    {
      id: 'neet',
      title: 'NEET',
      tags: ['Class 11', 'Class 12', 'Dropper'],
      link: '/courses?category=NEET',
      icon: (
        <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 shadow-sm">
          <Stethoscope className="w-8 h-8" />
        </div>
      ),
      bgAccent: 'from-rose-50/40'
    },
    {
      id: 'iit-jee',
      title: 'IIT JEE',
      tags: ['Class 11', 'Class 12', 'Dropper'],
      link: '/courses?category=IIT+JEE',
      icon: (
        <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 shadow-sm">
          <Atom className="w-8 h-8" />
        </div>
      ),
      bgAccent: 'from-amber-50/40'
    },
    {
      id: 'pre-foundation',
      title: 'Pre Foundation',
      tags: ['Class 8th', 'Class 9th', 'Class 10th', 'NTSE'],
      link: '/courses?category=Pre+Foundation',
      icon: (
        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm">
          <Backpack className="w-8 h-8" />
        </div>
      ),
      bgAccent: 'from-blue-50/40'
    },
    {
      id: 'school-boards',
      title: 'School Boards',
      tags: ['CBSE', 'ICSE', 'UP Board', 'Maharashtra Board'],
      link: '/courses?category=School+Boards',
      icon: (
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shadow-sm">
          <BookOpen className="w-8 h-8" />
        </div>
      ),
      bgAccent: 'from-emerald-50/40'
    },
    {
      id: 'btech-cse',
      title: 'B.Tech CSE & Skills',
      tags: ['MERN Stack', 'DSA Sheet', 'System Design', 'Placement Prep'],
      link: '/courses?category=B.Tech+CSE',
      icon: (
        <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-pw-primary shadow-sm">
          <Laptop className="w-8 h-8" />
        </div>
      ),
      bgAccent: 'from-purple-50/40'
    },
    {
      id: 'govt-job',
      title: 'Govt Job Exams',
      tags: ['SSC', 'Banking', 'Teaching', 'GATE'],
      link: '/courses?category=Govt+Job+Exams',
      icon: (
        <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-sm">
          <Landmark className="w-8 h-8" />
        </div>
      ),
      bgAccent: 'from-indigo-50/40'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Exam Categories
        </h2>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto">
          CW is preparing students for 35+ exam categories. Scroll down to find the one you are preparing for
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`relative bg-white rounded-3xl p-6 border border-slate-200 hover:border-pw-primary/50 shadow-sm hover:shadow-lg transition-all group overflow-hidden bg-gradient-to-br ${cat.bgAccent} to-white`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-pw-primary transition-colors">
                  {cat.title}
                </h3>

                {/* Sub Tags (Class 11, Class 12, Dropper) */}
                <div className="flex flex-wrap gap-1.5 mt-3 mb-6">
                  {cat.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <Link
                  to={cat.link}
                  className="inline-flex items-center space-x-1 text-sm font-extrabold text-slate-800 group-hover:text-pw-primary transition-colors"
                >
                  <span>Explore Category</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Graphic Icon */}
              <div className="transform group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Categories Link */}
      <div className="text-center mt-10">
        <Link
          to="/courses"
          className="inline-block text-sm font-bold text-pw-primary border-b-2 border-dotted border-pw-primary hover:text-pw-primaryDark transition-colors pb-0.5"
        >
          View All Categories (20)
        </Link>
      </div>
    </section>
  );
};
