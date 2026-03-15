import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, User as UserIcon, LogOut, Menu, X, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">CampusJobs</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/jobs" className="text-slate-600 hover:text-blue-600 font-medium px-3 py-2">Find Jobs</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="text-slate-600 hover:text-blue-600 font-medium px-3 py-2">Dashboard</Link>
                {user.role === 'employer' && (
                  <Link to="/post-job" className="text-slate-600 hover:text-blue-600 font-medium px-3 py-2">Post a Job</Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-slate-600 hover:text-blue-600 font-medium px-3 py-2 flex items-center">
                    <Shield className="h-4 w-4 mr-1" />
                    Admin
                  </Link>
                )}
                <div className="h-6 w-px bg-slate-200 mx-2" />
                <Link to="/profile">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <UserIcon className="h-4 w-4" />
                    <span>Profile</span>
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center space-x-2">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2">
          <Link to="/jobs" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Find Jobs</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Dashboard</Link>
              {user.role === 'employer' && (
                <Link to="/post-job" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Post a Job</Link>
              )}
              <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Profile</Link>
              {user.role === 'admin' && (
                <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Admin Panel</Link>
              )}
              <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-red-600 font-medium">Logout</button>
            </>
          ) : (
            <div className="pt-4 flex flex-col space-y-2">
              <Link to="/login" onClick={() => setIsOpen(false)} className="w-full">
                <Button variant="outline" className="w-full">Login</Button>
              </Link>
              <Link to="/signup" onClick={() => setIsOpen(false)} className="w-full">
                <Button className="w-full">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
