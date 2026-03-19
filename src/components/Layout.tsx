import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../authContext';
import { LogOut, Calendar, Users, Home, PlusSquare } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 text-emerald-600 font-bold text-xl">
                <PlusSquare className="w-8 h-8" />
                <span>HealthCare Plus</span>
              </Link>
              {isAuthenticated && (
                <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                  <Link to="/" className="text-slate-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium flex items-center gap-1">
                    <Home className="w-4 h-4" /> Home
                  </Link>
                  <Link to="/doctors" className="text-slate-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium flex items-center gap-1">
                    <Users className="w-4 h-4" /> Doctors
                  </Link>
                  <Link to="/appointments" className="text-slate-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> My Appointments
                  </Link>
                  {user?.role === 'Admin' && (
                    <Link to="/admin" className="text-slate-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium">
                      Admin Panel
                    </Link>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-500">Welcome, <span className="font-semibold text-slate-900">{user?.name}</span></span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-slate-600 hover:text-red-600 text-sm font-medium transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Link to="/login" className="text-slate-600 hover:text-emerald-600 text-sm font-medium">Login</Link>
                  <Link to="/register" className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};
