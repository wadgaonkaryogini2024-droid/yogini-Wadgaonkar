import React from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { User, Building2, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

import { useAuth } from '../context/AuthContext';

export const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'employer' ? 'employer' : 'student';
  
  const [role, setRole] = React.useState<'student' | 'employer'>(initialRole);
  const [isLoading, setIsLoading] = React.useState(false);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await signup(name, email, password, role);
      setSuccess('Account created successfully! Redirecting...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-slate-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <Card className="border-none shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-10 bg-blue-600 text-white flex flex-col justify-center">
              <h1 className="text-3xl font-bold mb-6">Join CampusJobs</h1>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-200 shrink-0" />
                  <span>Access thousands of student-focused job listings</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-200 shrink-0" />
                  <span>Connect directly with top hiring companies</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-200 shrink-0" />
                  <span>Build your professional profile and portfolio</span>
                </li>
              </ul>
            </div>
            
            <div className="p-8">
              <CardHeader className="p-0 mb-6">
                <h2 className="text-xl font-bold text-slate-900">Create your account</h2>
                <p className="text-slate-500 text-sm">Get started in less than 2 minutes</p>
              </CardHeader>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-600 text-sm rounded-lg">
                  {success}
                </div>
              )}

              <div className="flex p-1 bg-slate-100 rounded-lg mb-6">
                <button
                  onClick={() => setRole('student')}
                  className={cn(
                    'flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all',
                    role === 'student' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  )}
                >
                  <User className="h-4 w-4 mr-2" />
                  Student
                </button>
                <button
                  onClick={() => setRole('employer')}
                  className={cn(
                    'flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all',
                    role === 'employer' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  )}
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Employer
                </button>
              </div>

              <form onSubmit={handleSignup} className="space-y-4">
                <Input 
                  label="Full Name" 
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
                <Input 
                  label="Email Address" 
                  type="email" 
                  placeholder="john@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
                <Input 
                  label="Password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                
                <Button type="submit" className="w-full" isLoading={isLoading}>
                  Create Account
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
