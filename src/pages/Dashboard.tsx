import React from 'react';
import { Award, Zap, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { StudentDashboard } from '../components/dashboard/StudentDashboard';
import { TeacherDashboard } from '../components/dashboard/TeacherDashboard';
import { ParentDashboard } from '../components/dashboard/ParentDashboard';
import { AdminDashboard } from '../components/dashboard/AdminDashboard';

export default function Dashboard() {
  const { user } = useAuth();

  const renderDashboard = () => {
    switch (user?.role) {
      case 'teacher':
        return <TeacherDashboard user={user} />;
      case 'parent':
        return <ParentDashboard user={user} />;
      case 'admin':
        return <AdminDashboard user={user} />;
      case 'student':
      default:
        return <StudentDashboard user={user} />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <div className="relative">
            <img src={user?.photoURL} alt={user?.displayName} className="h-24 w-24 rounded-full border-4 border-white shadow-xl" />
            <div className="absolute -bottom-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 text-white shadow-lg">
              <Award className="h-6 w-6" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Welcome back, {user?.displayName}!</h1>
            <p className="mt-1 text-gray-600 capitalize">Role: <span className="text-blue-600 font-bold">{user?.role}</span></p>
          </div>
        </div>

        {user?.role === 'student' && (
          <div className="flex gap-4">
            <div className="flex flex-col items-center rounded-2xl bg-orange-50 p-4 border border-orange-100">
              <Zap className="h-6 w-6 text-orange-500" />
              <span className="mt-1 text-xl font-bold text-orange-600">{user?.streak || 0}</span>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Day Streak</span>
            </div>
            <div className="flex flex-col items-center rounded-2xl bg-blue-50 p-4 border border-blue-100">
              <Star className="h-6 w-6 text-blue-500" />
              <span className="mt-1 text-xl font-bold text-blue-600">{user?.xp?.toLocaleString() || 0}</span>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Shiksha XP</span>
            </div>
          </div>
        )}
      </div>

      {renderDashboard()}
    </div>
  );
}
