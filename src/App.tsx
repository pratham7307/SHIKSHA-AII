import React, { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/common/Layout';

// Lazy loading pages (implementing them next)
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Learning from './pages/Learning';
import Dashboard from './pages/Dashboard';
import Test from './pages/Test';
import Contribute from './pages/Contribute';
import About from './pages/About';
import Insights from './pages/Insights';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Tests from './pages/Tests';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
}

import { ErrorBoundary } from './components/common/ErrorBoundary';
import { BadgeNotification } from './components/common/BadgeNotification';

function BadgeNotificationWrapper() {
  const { lastEarnedBadge, clearLastEarnedBadge } = useAuth();
  return <BadgeNotification badge={lastEarnedBadge} onClose={clearLastEarnedBadge} />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
      <Router>
        <Layout>
          <BadgeNotificationWrapper />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/tests" element={
              <ProtectedRoute>
                <Tests />
              </ProtectedRoute>
            } />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/learning/:courseId/:lessonId" element={
              <ProtectedRoute>
                <Learning />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/test/:courseId" element={
              <ProtectedRoute>
                <Test />
              </ProtectedRoute>
            } />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/about" element={<About />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
    </ErrorBoundary>
  );
}
