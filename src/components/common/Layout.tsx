import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Menu, User, LogOut, BookOpen, LayoutDashboard, HelpCircle, Info, PlusCircle, BarChart2, ClipboardCheck } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: BookOpen },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Tests', path: '/tests', icon: ClipboardCheck },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Insights', path: '/insights', icon: BarChart2 },
    { name: 'Contribute', path: '/contribute', icon: PlusCircle },
    { name: 'About', path: '/about', icon: Info },
    { name: 'FAQ', path: '/faq', icon: HelpCircle },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
              S
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Shiksha <span className="text-blue-600">AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-blue-600",
                  location.pathname === link.path ? "text-blue-600" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              className="h-10 w-64 rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button className="relative rounded-full p-2 text-gray-600 hover:bg-gray-100">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="flex items-center gap-2 rounded-full border p-1 pr-3 hover:bg-gray-50">
                <img src={user.photoURL} alt={user.displayName} className="h-8 w-8 rounded-full" />
                <span className="hidden text-sm font-medium text-gray-700 sm:block">{user.displayName}</span>
              </Link>
              <button onClick={logout} className="rounded-full p-2 text-gray-600 hover:bg-gray-100">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Login
            </Link>
          )}

          <button className="md:hidden rounded-full p-2 text-gray-600 hover:bg-gray-100">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 font-bold text-white">
                S
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900">
                Shiksha <span className="text-blue-600">AI</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-600">
              Empowering students through AI-driven personalized learning paths and modern digital content.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">Explore</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/courses" className="hover:text-blue-600">All Courses</Link></li>
              <li><Link to="/tests" className="hover:text-blue-600">Assessments</Link></li>
              <li><Link to="/insights" className="hover:text-blue-600">Learning Insights</Link></li>
              <li><Link to="/contribute" className="hover:text-blue-600">Contribute Content</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/faq" className="hover:text-blue-600">FAQs</Link></li>
              <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact Support</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Shiksha AI. Inspired by DIKSHA Platform.
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
