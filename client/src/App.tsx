import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.js';
import { Navbar } from './components/layout/Navbar.js';
import { Footer } from './components/layout/Footer.js';
import { AuthModal } from './components/auth/AuthModal.js';
import { HomePage } from './pages/HomePage.js';
import { CourseCatalogPage } from './pages/CourseCatalogPage.js';
import { CourseDetailPage } from './pages/CourseDetailPage.js';
import { LearnCoursePage } from './pages/LearnCoursePage.js';
import { MyLearningPage } from './pages/MyLearningPage.js';
import { InstructorDashboard } from './pages/instructor/InstructorDashboard.js';
import { CurriculumBuilderPage } from './pages/instructor/CurriculumBuilderPage.js';
import { AdminDashboard } from './pages/admin/AdminDashboard.js';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses" element={<CourseCatalogPage />} />
              <Route path="/course/:slug" element={<CourseDetailPage />} />
              <Route path="/learn/:courseId" element={<LearnCoursePage />} />
              <Route path="/my-learning" element={<MyLearningPage />} />
              <Route path="/my-batches" element={<MyLearningPage />} />
              <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
              <Route path="/instructor/builder/:courseId" element={<CurriculumBuilderPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
          <AuthModal />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
