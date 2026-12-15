import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, User, LogOut, LayoutDashboard, ClipboardCheck, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  const scrollToHowItWorks = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById('how-it-works');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:bg-blue-700 transition-colors">
            <Activity className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-slate-900 leading-none">
              DiaPredict
            </span>
            <span className="text-[10px] font-medium text-slate-500 tracking-wide uppercase mt-0.5">
              Risk Assessment
            </span>
          </div>
        </Link>

        {/* Desktop Public Navigation Links */}
        {!isAuthenticated && (
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <a 
              href="#how-it-works" 
              onClick={scrollToHowItWorks}
              className="hover:text-blue-600 transition-colors"
            >
              How It Works
            </a>
            <Link to="/nutrition" className="hover:text-blue-600 transition-colors">
              Health Guide
            </Link>
          </nav>
        )}

        {/* Right Navigation / User Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-blue-600" />
                <span>Dashboard</span>
              </Link>

              <Link
                to="/assessment"
                className="btn-primary text-xs py-2 px-3.5"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Check My Health</span>
              </Link>

              <div className="h-6 w-px bg-slate-200 mx-1" />

              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                  title="View Profile"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                    {user?.full_name ? user.full_name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                  </div>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-xs font-semibold text-slate-700 hover:text-blue-600 px-3.5 py-2 rounded-lg transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="btn-primary text-xs py-2 px-4 font-semibold"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-4 space-y-3">
          {!isAuthenticated ? (
            <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Home
              </Link>
              <a 
                href="#how-it-works" 
                onClick={scrollToHowItWorks}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                How It Works
              </a>
              <Link 
                to="/nutrition" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Health Guide
              </Link>
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-secondary text-xs text-center py-2.5"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary text-xs text-center py-2.5"
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              <Link 
                to="/dashboard" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Dashboard
              </Link>
              <Link 
                to="/assessment" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Check My Health
              </Link>
              <Link 
                to="/analysis" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Health Insights
              </Link>
              <Link 
                to="/reports" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Reports
              </Link>
              <Link 
                to="/nutrition" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Nutrition Guide
              </Link>
              <Link 
                to="/profile" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-50"
              >
                Profile Settings
              </Link>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 text-left font-semibold"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
