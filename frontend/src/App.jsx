import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage.jsx';
import { LoginPage } from './pages/auth/LoginPage.jsx';
import { RegisterPage } from './pages/auth/RegisterPage.jsx';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage.jsx';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage.jsx';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage.jsx';

import { SidebarLayout } from './components/layout/SidebarLayout.jsx';
import { ProtectedRoute } from './components/common/ProtectedRoute.jsx';

import { DashboardPage } from './pages/dashboard/DashboardPage.jsx';
import { ExploreCareersPage } from './pages/dashboard/ExploreCareersPage.jsx';
import { TrackDetailPage } from './pages/dashboard/TrackDetailPage.jsx';
import { PracticeQuizzesPage } from './pages/dashboard/PracticeQuizzesPage.jsx';
import { QuizPage } from './pages/dashboard/QuizPage.jsx';
import { QuizResultPage } from './pages/dashboard/QuizResultPage.jsx';
import { MockInterviewsPage } from './pages/dashboard/MockInterviewsPage.jsx';
import { LearningResourcesPage } from './pages/dashboard/LearningResourcesPage.jsx';
import { MyProgressPage } from './pages/dashboard/MyProgressPage.jsx';
import { ProfilePage } from './pages/dashboard/ProfilePage.jsx';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage.jsx';
import { AdminLoginPage } from './pages/admin/AdminLoginPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Student & Platform Routes */}
      <Route
        element={
          <ProtectedRoute>
            <SidebarLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/explore" element={<ExploreCareersPage filterType="all" />} />
        <Route path="/government-exams" element={<ExploreCareersPage filterType="exam" />} />
        <Route path="/software-roles" element={<ExploreCareersPage filterType="role" />} />
        <Route path="/track/:targetType/:slug" element={<TrackDetailPage />} />
        <Route path="/practice-quizzes" element={<PracticeQuizzesPage />} />
        <Route path="/quiz/:attemptId" element={<QuizPage />} />
        <Route path="/quiz-result/:attemptId" element={<QuizResultPage />} />
        <Route path="/mock-interviews" element={<MockInterviewsPage />} />
        <Route path="/learning-resources" element={<LearningResourcesPage />} />
        <Route path="/my-progress" element={<MyProgressPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
