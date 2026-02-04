import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Briefcase, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = ({ isAdmin = false }) => {
  const { user, signOut, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white font-['Manrope']">
              EduHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  data-testid="nav-dashboard"
                  className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/admin/courses"
                  data-testid="nav-manage-courses"
                  className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Courses</span>
                </Link>
                <Link
                  to="/admin/jobs"
                  data-testid="nav-manage-jobs"
                  className="text-slate-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Jobs</span>
                </Link>
                <Link
                  to="/admin/categories"
                  data-testid="nav-manage-categories"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Categories
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/courses"
                  data-testid="nav-courses"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Courses
                </Link>
                <Link
                  to="/jobs"
                  data-testid="nav-jobs"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Jobs
                </Link>
              </>
            )}

            {isAuthenticated ? (
              <button
                onClick={handleSignOut}
                data-testid="nav-signout-btn"
                className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-all active:scale-95"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link
                to="/admin/login"
                data-testid="nav-admin-login"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all active:scale-95 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              >
                Admin Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-300 hover:text-white"
            data-testid="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2" data-testid="mobile-menu">
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="block text-slate-300 hover:text-white py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/courses"
                  className="block text-slate-300 hover:text-white py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Courses
                </Link>
                <Link
                  to="/admin/jobs"
                  className="block text-slate-300 hover:text-white py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Jobs
                </Link>
                <Link
                  to="/admin/categories"
                  className="block text-slate-300 hover:text-white py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Categories
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/courses"
                  className="block text-slate-300 hover:text-white py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Courses
                </Link>
                <Link
                  to="/jobs"
                  className="block text-slate-300 hover:text-white py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Jobs
                </Link>
              </>
            )}

            {isAuthenticated ? (
              <button
                onClick={() => {
                  handleSignOut();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left text-slate-300 hover:text-white py-2"
              >
                Sign Out
              </button>
            ) : (
              <Link
                to="/admin/login"
                className="block text-slate-300 hover:text-white py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;