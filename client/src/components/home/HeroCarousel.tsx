// HeroCarousel banner showcasing live batches and university offerings
// Contributed by Niyati (Roll: 2410991298)
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle2, Compass, BookOpen, Infinity as InfinityIcon, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.js';

interface BannerSlide {
  id: string;
  tag: string;
  title: string;
  target: string;
  price: string;
  features: string[];
  courseSlug: string;
  bgColor: string;
  accentColor: string;
}

export const HeroCarousel: React.FC = () => {
  const { openAuthModal } = useAuth();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: BannerSlide[] = [
    {
      id: 'neet-360',
      tag: 'FLAGSHIP MEDICAL BATCH',
      title: 'NEET 360',
      target: 'For 12th & Dropper NEET Aspirants',
      price: '₹1,999/-',
      features: [
        'Tracker 360',
        'Practice Sheets',
        'Infinite Practice & Pitara',
        'NCERT Punch Books',
        'FREE Abhyaas Test Series',
        'Chapterwise BluePrints & Mindmaps'
      ],
      courseSlug: 'lakshya-neet-360-dropper-batch',
      bgColor: 'from-blue-900 via-indigo-900 to-slate-900',
      accentColor: 'text-cyan-400'
    },
    {
      id: 'jee-arjuna',
      tag: 'ENGINEERING TOP RANKERS',
      title: 'ARJUNA JEE 2026',
      target: 'Class 11 & Dropper Main + Advanced',
      price: '₹2,499/-',
      features: [
        'Daily 3 Live Lectures',
        'Ranker DPPs & Solutions',
        'Formula Mindmaps',
        'All-India Abhyaas Tests',
        '24x7 Guru Doubt Resolution',
        'Personalized Mentorship'
      ],
      courseSlug: 'arjuna-jee-2026-main-advanced',
      bgColor: 'from-purple-950 via-slate-900 to-indigo-950',
      accentColor: 'text-amber-400'
    },
    {
      id: 'super-coders',
      tag: 'B.TECH CSE & SDE PLACEMENT',
      title: 'SUPER CODERS',
      target: 'Full-Stack MERN, HLS Streaming & BullMQ Systems',
      price: '₹2,999/-',
      features: [
        'MERN Stack & TypeScript',
        'Signed Expiring Media URLs',
        'BullMQ Background Queues',
        'Throttled Progress Telemetry',
        'Auto PDF Certificates',
        'DSA 450 Sheet Solved'
      ],
      courseSlug: 'chitkara-super-coders-mern-systems',
      bgColor: 'from-slate-950 via-indigo-950 to-blue-950',
      accentColor: 'text-emerald-400'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <section className="relative overflow-hidden bg-white pt-4 pb-12">
      {/* Top Banner Slide */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative rounded-3xl p-6 sm:p-10 bg-gradient-to-r ${slide.bgColor} text-white shadow-2xl transition-all duration-700`}>
          
          {/* Subtle PW Watermark Brand Seal */}
          <div className="absolute right-6 top-6 flex items-center space-x-2 opacity-80">
            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-black text-amber-400 text-sm">
              CW
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-300">CHITKARA</p>
              <p className="text-xs font-black tracking-tight text-white">WALLAH</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-amber-300 border border-white/10">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-sm">
                {slide.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-medium">
                {slide.target}
              </p>
            </div>

            {/* Middle Feature Grid (Matching PW Screenshot) */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5">
              <div className="grid grid-cols-2 gap-3">
                {slide.features.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs font-semibold text-slate-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Price & CTA */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center space-y-4">
              <div className="text-center lg:text-right">
                <span className="text-xs text-slate-400 block font-medium">Special Batch Offer</span>
                <span className="text-3xl sm:text-4xl font-extrabold text-cyan-300">
                  Price:- {slide.price}
                </span>
              </div>

              <Link
                to={`/course/${slide.courseSlug}`}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-black text-base rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-center flex items-center justify-center space-x-2"
              >
                <span>Join Now</span>
                <ChevronRight className="w-5 h-5 font-bold" />
              </Link>
            </div>
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-all"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-all"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-1.5 mt-6">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentSlide ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Hero Tagline & Alakh Sir Speech Bubbles (Matching PW Screenshot) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-b from-slate-50 to-white rounded-3xl p-6 sm:p-10 border border-slate-200">
          
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Bharat's <span className="text-pw-primary">Trusted & Affordable</span> Educational Platform
            </h2>
            <p className="text-base text-slate-600 max-w-xl">
              Unlock your potential by signing up with <strong>Chitkara Wallah</strong>. The most affordable learning solution built for dreamers, achievers, and future leaders across India.
            </p>
            <div>
              <button
                onClick={openAuthModal}
                className="px-8 py-3.5 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-base rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* PW Illustrative Speech Bubble Scene */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-sm flex items-center justify-center py-6">
              
              {/* Teacher Avatar with Pi symbol shirt (Alakh Sir replica) */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-slate-900 to-indigo-900 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
                  <span className="text-3xl font-black text-amber-400 font-serif">π</span>
                </div>
                <span className="mt-2 text-xs font-black text-slate-800">Alakh Sir</span>
                <span className="text-[10px] text-slate-500 font-bold">CW Guru</span>
              </div>

              {/* Student Avatar */}
              <div className="flex flex-col items-center ml-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
                  <span className="text-2xl font-bold text-white">👩‍🎓</span>
                </div>
                <span className="mt-2 text-xs font-bold text-slate-800">Learner</span>
              </div>

              {/* Speech Bubble 1 */}
              <div className="absolute -top-3 left-6 bg-white border border-slate-200 shadow-md rounded-2xl px-3 py-1.5 text-[11px] font-bold text-slate-700 animate-bounce duration-1000">
                Sir, What is CW? 💭
              </div>

              {/* Speech Bubble 2 */}
              <div className="absolute -bottom-4 right-2 bg-pw-primary text-white shadow-lg rounded-2xl px-3.5 py-2 text-xs font-semibold max-w-[210px] leading-snug">
                CW is where students learn with love and grow with guidance! ❤️
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
